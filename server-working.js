// Minimal working server for Python questions
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3005;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// MongoDB Connection
const MONGODB_URI = 'mongodb+srv://sujayrrgl_db_user:06Dg1UCioYaf1vf7@cluster0.c5zgdim.mongodb.net/placementprep?retryWrites=true&w=majority';

mongoose.connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
})
.then(() => console.log('Connected to MongoDB successfully!'))
.catch((err) => console.error('MongoDB connection error:', err));

// Schemas
const userSchema = new mongoose.Schema({
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    course: { type: String, required: true },
    section: { type: String, required: true },
    college: { type: String, required: true },
    gradYear: { type: Number, required: true },
    createdAt: { type: Date, default: Date.now }
});

const quizDatasetSchema = new mongoose.Schema({
    name: { type: String, required: true },
    language: { type: String, required: true },
    stepNumber: { type: Number, required: true },
    description: { type: String, required: true },
    questions: [{
        question: { type: String, required: true },
        options: {
            A: { type: String, required: true },
            B: { type: String, required: true },
            C: { type: String, required: true },
            D: { type: String, required: true }
        },
        correctAnswer: { type: String, required: true, enum: ['A', 'B', 'C', 'D'] },
        explanation: { type: String }
    }],
    createdAt: { type: Date, default: Date.now }
});

const userProgressSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    language: { type: String, required: true },
    currentStep: { type: Number, default: 1 },
    completedSteps: [{ type: Number }],
    quizAttempts: [{
        stepNumber: { type: Number, required: true },
        score: { type: Number, required: true },
        totalQuestions: { type: Number, required: true },
        passed: { type: Boolean, required: true },
        attemptedAt: { type: Date, default: Date.now }
    }],
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);
const QuizDataset = mongoose.model('QuizDataset', quizDatasetSchema);
const UserProgress = mongoose.model('UserProgress', userProgressSchema);

// Routes
app.post('/api/register', async (req, res) => {
    try {
        const { firstName, lastName, course, section, email, college, gradYear, password } = req.body;
        
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User with this email already exists' });
        }
        
        const hashedPassword = await bcrypt.hash(password, 10);
        
        const newUser = new User({
            firstName, lastName, course, section, email, college, gradYear,
            password: hashedPassword, createdAt: new Date()
        });
        
        await newUser.save();
        res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ message: 'Registration failed', error: error.message });
    }
});

app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }
        
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }
        
        const token = jwt.sign(
            { userId: user._id, email: user.email },
            'your_jwt_secret_key_here',
            { expiresIn: '1h' }
        );
        
        res.status(200).json({
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                course: user.course,
                section: user.section,
                college: user.college,
                gradYear: user.gradYear
            }
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Login failed', error: error.message });
    }
});

// Add questions to a specific quiz step
app.post('/api/quiz/add-questions', async (req, res) => {
    try {
        const { language, stepNumber, name, description, questions } = req.body;
        
        // Validate step number
        if ((language === 'Java' || language === 'Python') && (stepNumber < 1 || stepNumber > 10)) {
            return res.status(400).json({ 
                message: 'Step number must be between 1 and 10 for ' + language 
            });
        } else if (language !== 'Java' && language !== 'Python' && (stepNumber < 3 || stepNumber > 10)) {
            return res.status(400).json({ 
                message: 'This endpoint is for adding questions to steps 3-10 only' 
            });
        }
        
        // Validate required fields
        if (!name || !description || !questions || !Array.isArray(questions)) {
            return res.status(400).json({ 
                message: 'Missing required fields: name, description, questions (array)' 
            });
        }
        
        // Validate each question structure
        for (const question of questions) {
            if (!question.question || !question.options || !question.correctAnswer) {
                return res.status(400).json({ 
                    message: 'Each question must have: question, options (A,B,C,D), correctAnswer' 
                });
            }
            
            // Validate options structure
            const requiredOptions = ['A', 'B', 'C', 'D'];
            for (const option of requiredOptions) {
                if (!question.options[option]) {
                    return res.status(400).json({ 
                        message: `Each question must have options for A, B, C, D. Missing option: ${option}` 
                    });
                }
            }
            
            // Validate correct answer
            if (!requiredOptions.includes(question.correctAnswer)) {
                return res.status(400).json({ 
                    message: 'Correct answer must be one of: A, B, C, D' 
                });
            }
        }
        
        // Create new quiz dataset
        const newQuiz = {
            name,
            language,
            stepNumber: parseInt(stepNumber),
            description,
            questions,
            createdAt: new Date()
        };
        
        try {
            // Check if step already exists
            const existingQuiz = await QuizDataset.findOne({ 
                language, 
                stepNumber: parseInt(stepNumber) 
            });
            
            if (existingQuiz) {
                // Update existing quiz
                await QuizDataset.updateOne(
                    { language, stepNumber: parseInt(stepNumber) },
                    newQuiz
                );
                console.log(`Updated quiz for ${language} step ${stepNumber}`);
            } else {
                // Create new quiz
                const quiz = new QuizDataset(newQuiz);
                await quiz.save();
                console.log(`Added new quiz for ${language} step ${stepNumber}`);
            }
            
            res.status(201).json({ 
                message: `Successfully added questions for ${language} step ${stepNumber}`,
                stepNumber,
                totalQuestions: questions.length
            });
            
        } catch (mongooseError) {
            console.error('MongoDB save error:', mongooseError.message);
            res.status(500).json({ message: 'Failed to save quiz questions' });
        }
        
    } catch (error) {
        console.error('Add questions error:', error);
        res.status(500).json({ message: 'Failed to add questions', error: error.message });
    }
});

// Get specific quiz step data
app.get('/api/quiz/get-step/:language/:stepNumber', async (req, res) => {
    try {
        const { language, stepNumber } = req.params;
        
        try {
            const quiz = await QuizDataset.findOne({ 
                language, 
                stepNumber: parseInt(stepNumber) 
            });
            
            if (quiz) {
                res.status(200).json({
                    language,
                    stepNumber: parseInt(stepNumber),
                    name: quiz.name,
                    description: quiz.description,
                    questions: quiz.questions,
                    totalQuestions: quiz.questions.length
                });
            } else {
                res.status(404).json({ 
                    message: `Step ${stepNumber} not found for language ${language}` 
                });
            }
            
        } catch (mongooseError) {
            console.error('MongoDB error:', mongooseError.message);
            res.status(500).json({ message: 'Failed to fetch quiz step' });
        }
        
    } catch (error) {
        console.error('Get quiz step error:', error);
        res.status(500).json({ message: 'Failed to get quiz step', error: error.message });
    }
});

// Submit quiz attempt and update progress
app.post('/api/quiz/submit', async (req, res) => {
    try {
        const { userId, language, stepNumber, answers } = req.body;
        
        // Get the quiz dataset to check answers
        let dataset;
        try {
            dataset = await QuizDataset.findOne({ language, stepNumber: parseInt(stepNumber) });
        } catch (mongooseError) {
            return res.status(500).json({ message: 'MongoDB error, cannot submit quiz' });
        }
        
        if (!dataset) {
            return res.status(404).json({ message: 'Quiz dataset not found' });
        }
        
        // Calculate score
        let score = 0;
        const results = [];
        
        dataset.questions.forEach((question, index) => {
            const userAnswer = answers[index];
            const isCorrect = userAnswer === question.correctAnswer;
            if (isCorrect) score++;
            
            results.push({
                question: question.question,
                userAnswer,
                correctAnswer: question.correctAnswer,
                isCorrect
            });
        });
        
        const totalQuestions = dataset.questions.length;
        const passed = score >= 12; // Pass if 12 or more out of 20
        
        // Update or create user progress
        let userProgress;
        try {
            console.log(`Looking for progress - userId: ${userId}, language: ${language}, stepNumber: ${stepNumber}`);
            userProgress = await UserProgress.findOne({ userId, language });
            console.log('Found user progress:', userProgress);
            
            if (!userProgress) {
                userProgress = new UserProgress({
                    userId,
                    language,
                    currentStep: passed ? Math.min(stepNumber + 1, 10) : stepNumber,
                    completedSteps: passed ? [stepNumber] : [],
                    quizAttempts: [{
                        stepNumber,
                        score,
                        totalQuestions,
                        passed,
                        attemptedAt: new Date()
                    }]
                });
            } else {
                // Add quiz attempt
                userProgress.quizAttempts.push({
                    stepNumber,
                    score,
                    totalQuestions,
                    passed,
                    attemptedAt: new Date()
                });
                
                // Update progress if passed and step not already completed
                if (passed && !userProgress.completedSteps.includes(stepNumber)) {
                    userProgress.completedSteps.push(stepNumber);
                    userProgress.currentStep = Math.min(stepNumber + 1, 10);
                }
                
                userProgress.updatedAt = new Date();
            }
            
            await userProgress.save();
            console.log('Progress saved for', language, 'step:', stepNumber, 'passed:', passed, 'new currentStep:', userProgress.currentStep, 'completedSteps:', userProgress.completedSteps);
        } catch (mongooseError) {
            console.error('MongoDB progress save error:', mongooseError.message);
            return res.status(500).json({ message: 'Failed to save progress' });
        }
        
        res.status(200).json({
            score,
            totalQuestions,
            passed,
            results,
            nextStepUnlocked: passed,
            currentStep: userProgress.currentStep
        });
    } catch (error) {
        console.error('Submit quiz error:', error);
        res.status(500).json({ message: 'Failed to submit quiz', error: error.message });
    }
});

// Get user progress
app.get('/api/progress/:userId/:language', async (req, res) => {
    try {
        const { userId, language } = req.params;
        
        let progress;
        try {
            progress = await UserProgress.findOne({ userId, language });
        } catch (mongooseError) {
            return res.status(500).json({ message: 'MongoDB error, cannot fetch progress' });
        }
        
        if (!progress) {
            // Return default progress if none exists
            return res.status(200).json({
                userId,
                language,
                currentStep: 1,
                completedSteps: [],
                quizAttempts: []
            });
        }
        
        res.status(200).json(progress);
    } catch (error) {
        console.error('Get progress error:', error);
        res.status(500).json({ message: 'Failed to fetch progress', error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
