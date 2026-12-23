const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const dns = require('dns');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3005;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files
app.use(express.static('.'));

// Set custom DNS servers to bypass local DNS issues
dns.setServers(['8.8.8.8', '1.1.1.1']);

// MongoDB Connection with optimized settings
const MONGODB_URI = 'mongodb+srv://sujayrrgl_db_user:06Dg1UCioYaf1vf7@cluster0.c5zgdim.mongodb.net/placementprep?retryWrites=true&w=majority';

// Fallback to local file storage if MongoDB fails
const DATA_FILE = path.join(__dirname, 'data.json');
let users = [];
let mongoConnected = false;
let fileStorageEnabled = false;

// Load data from file if exists
function loadFromFile() {
    try {
        if (fs.existsSync(DATA_FILE)) {
            const data = fs.readFileSync(DATA_FILE, 'utf8');
            const parsed = JSON.parse(data);
            users = parsed.users || [];
            fileStorageEnabled = true;
            console.log('Loaded data from local file storage');
        }
    } catch (error) {
        console.log('No existing data file found, starting fresh');
    }
}

// Save data to file
function saveToFile() {
    try {
        const data = {
            users,
            lastSaved: new Date().toISOString()
        };
        fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    } catch (error) {
        console.error('Error saving to file:', error.message);
    }
}

// Optimized MongoDB connection
async function connectToMongo() {
    try {
        console.log('Connecting to MongoDB...');
        await mongoose.connect(MONGODB_URI, {
            serverSelectionTimeoutMS: 5000,  // Reduced timeout
            socketTimeoutMS: 45000,          // Increased socket timeout
            maxPoolSize: 10,                // Connection pooling
            minPoolSize: 2,                 // Minimum connections
            maxIdleTimeMS: 30000,           // Close idle connections
            retryWrites: true,
            w: 'majority',



        });
        console.log('Connected to MongoDB successfully!');
        mongoConnected = true;
    } catch (err) {
        console.error('MongoDB connection failed:', err.message);
        console.log('Switching to local file storage...');
        loadFromFile();
    }
}

// Connect to MongoDB
connectToMongo();

// User Schema
const userSchema = new mongoose.Schema({
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    course: { type: String, required: true },
    section: { type: String, required: true },
    college: { type: String, required: true },
    gradYear: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

// Professor Schema
const professorSchema = new mongoose.Schema({
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    department: { type: String, required: true },
    designation: { type: String, required: true },
    empId: { type: String, default: '' },
    college: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    roomCode: { type: String, unique: true, sparse: true },
    createdAt: { type: Date, default: Date.now }
});

const Professor = mongoose.model('Professor', professorSchema);

// Quiz Schema
const quizDatasetSchema = new mongoose.Schema({
    name: { type: String, required: true },
    language: { type: String, required: true }, // 'C', 'Java', 'Python', 'DSA_C'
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

// User Progress Schema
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
        timeSpent: { type: Number, default: 0 }, // Time spent in seconds
        answers: [{
            question: { type: String },
            userAnswer: { type: String },
            correctAnswer: { type: String },
            isCorrect: { type: Boolean },
            explanation: { type: String }
        }],
        attemptedAt: { type: Date, default: Date.now }
    }],
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

const QuizDataset = mongoose.model('QuizDataset', quizDatasetSchema);
const UserProgress = mongoose.model('UserProgress', userProgressSchema);

// Professor Question Schema (for Question Bank)
const professorQuestionSchema = new mongoose.Schema({
    professorId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Professor' },
    roomCode: { type: String, required: true },
    question: { type: String, required: true },
    options: {
        A: { type: String, required: true },
        B: { type: String, required: true },
        C: { type: String, required: true },
        D: { type: String, required: true }
    },
    correctAnswer: { type: String, required: true, enum: ['A', 'B', 'C', 'D'] },
    createdAt: { type: Date, default: Date.now }
});

// Mock Assessment Result Schema
const mockAssessmentResultSchema = new mongoose.Schema({
    studentId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    roomCode: { type: String, required: true },
    professorId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Professor' },
    answers: [{
        questionId: { type: mongoose.Schema.Types.ObjectId, required: true },
        selectedOption: { type: String, required: true }
    }],
    score: { type: Number, required: true },
    totalQuestions: { type: Number, required: true },
    submittedAt: { type: Date, default: Date.now }
});

const ProfessorQuestion = mongoose.model('ProfessorQuestion', professorQuestionSchema);
const MockAssessmentResult = mongoose.model('MockAssessmentResult', mockAssessmentResultSchema);

// Custom Test Schema (for 20/40 marks tests)
const customTestSchema = new mongoose.Schema({
    professorId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Professor' },
    roomCode: { type: String, required: true },
    testHeading: { type: String, required: true },
    testType: { type: String, required: true, enum: ['20marks', '40marks'] },
    status: { type: String, default: 'active', enum: ['active', 'archived'] },
    sections: [{
        sectionName: { type: String, required: true },
        marksPerQuestion: { type: Number, required: true },
        questions: [{
            questionText: { type: String, required: true },
            questionNumber: { type: Number, required: true }
        }]
    }],
    totalMarks: { type: Number, required: true },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

// Custom Test Submission Schema (student answers)
const customTestSubmissionSchema = new mongoose.Schema({
    testId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'CustomTest' },
    studentId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    professorId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Professor' },
    roomCode: { type: String, required: true },
    answers: [{
        sectionIndex: { type: Number, required: true },
        questionIndex: { type: Number, required: true },
        answerText: { type: String, default: '' }
    }],
    status: { type: String, default: 'submitted', enum: ['submitted', 'graded', 'published'] },
    submittedAt: { type: Date, default: Date.now },
    gradedAt: { type: Date },
    publishedAt: { type: Date }
});

// Graded Submission Schema (professor's grading with feedback)
const gradedSubmissionSchema = new mongoose.Schema({
    submissionId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'CustomTestSubmission' },
    testId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'CustomTest' },
    studentId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    professorId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Professor' },
    questionGrades: [{
        sectionIndex: { type: Number, required: true },
        questionIndex: { type: Number, required: true },
        marksAwarded: { type: Number, required: true, min: 0 },
        maxMarks: { type: Number, required: true },
        feedback: { type: String, default: '' }
    }],
    totalMarksAwarded: { type: Number, required: true },
    totalMaxMarks: { type: Number, required: true },
    percentage: { type: Number, required: true },
    status: { type: String, default: 'saved', enum: ['saved', 'published'] },
    savedAt: { type: Date, default: Date.now },
    publishedAt: { type: Date }
});

const CustomTest = mongoose.model('CustomTest', customTestSchema);
const CustomTestSubmission = mongoose.model('CustomTestSubmission', customTestSubmissionSchema);
const GradedSubmission = mongoose.model('GradedSubmission', gradedSubmissionSchema);

// MCQ Test Schema (for named MCQ tests with auto-grading)
const mcqTestSchema = new mongoose.Schema({
    professorId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Professor' },
    roomCode: { type: String, required: true },
    testName: { type: String, required: true },
    status: { type: String, default: 'active', enum: ['active', 'archived'] },
    questions: [{
        question: { type: String, required: true },
        options: {
            A: { type: String, required: true },
            B: { type: String, required: true },
            C: { type: String, required: true },
            D: { type: String, required: true }
        },
        correctAnswer: { type: String, required: true, enum: ['A', 'B', 'C', 'D'] },
        explanation: { type: String, default: '' }
    }],
    totalQuestions: { type: Number, required: true },
    createdAt: { type: Date, default: Date.now }
});

// MCQ Submission Schema (auto-graded student submissions)
const mcqSubmissionSchema = new mongoose.Schema({
    testId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'MCQTest' },
    studentId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    professorId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Professor' },
    roomCode: { type: String, required: true },
    answers: [{
        questionIndex: { type: Number, required: true },
        selectedOption: { type: String, required: true }
    }],
    score: { type: Number, required: true },
    totalQuestions: { type: Number, required: true },
    percentage: { type: Number, required: true },
    submittedAt: { type: Date, default: Date.now }
});

const MCQTest = mongoose.model('MCQTest', mcqTestSchema);
const MCQSubmission = mongoose.model('MCQSubmission', mcqSubmissionSchema);

// Generate unique 6-digit room code
function generateRoomCode() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = '';
    for (let i = 0; i < 6; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
}

// Generate unique room code (check for duplicates)
async function generateUniqueRoomCode() {
    let code;
    let exists = true;
    let attempts = 0;
    const maxAttempts = 100;
    
    while (exists && attempts < maxAttempts) {
        code = generateRoomCode();
        try {
            exists = await Professor.findOne({ roomCode: code });
        } catch (error) {
            console.error('Error checking room code:', error.message);
            exists = false;
        }
        attempts++;
    }
    
    if (attempts >= maxAttempts) {
        throw new Error('Could not generate unique room code');
    }
    
    return code;
}

// Routes
// Register User
app.post('/api/register', async (req, res) => {
    try {
        const { firstName, lastName, course, section, email, college, gradYear, password } = req.body;
        
        console.log('=== REGISTRATION DEBUG ===');
        console.log('Received data:', { firstName, lastName, course, section, email, college, gradYear });

        // Check if user already exists
        let existingUser;
        try {
            existingUser = await User.findOne({ email });
        } catch (mongooseError) {
            // Fallback to file storage
            existingUser = users.find(user => user.email === email);
        }

        if (existingUser) {
            return res.status(400).json({ message: 'User with this email already exists' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        const newUser = {
            firstName,
            lastName,
            course,
            section,
            college,
            gradYear,
            email,
            password: hashedPassword,
            createdAt: new Date()
        };
        
        console.log('Creating user with data:', newUser);

        try {
            // Try to save to MongoDB
            const user = new User(newUser);
            await user.save();
            console.log('User saved to MongoDB successfully');
            console.log('Saved user ID:', user._id);
        } catch (mongooseError) {
            // Fallback to file storage
            console.error('MongoDB save error:', mongooseError.message);
            newUser._id = Date.now().toString();
            users.push(newUser);
            saveToFile();
            console.log('User saved to file storage due to MongoDB error');
        }
        
        console.log('=== END REGISTRATION DEBUG ===');

        res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ message: 'Registration failed', error: error.message });
    }
});

// Login User
app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        console.log('=== LOGIN DEBUG ===');
        console.log('Login attempt for email:', email);

        // Find user by email
        let user;
        try {
            user = await User.findOne({ email });
            console.log('Found user in MongoDB:', user ? 'YES' : 'NO');
        } catch (mongooseError) {
            // Fallback to file storage
            user = users.find(u => u.email === email);
            console.log('Found user in file storage:', user ? 'YES' : 'NO');
        }

        if (!user) {
            console.log('User not found');
            return res.status(400).json({ message: 'Invalid email or password' });
        }
        
        console.log('User data found:', {
            id: user._id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            course: user.course,
            section: user.section,
            college: user.college,
            gradYear: user.gradYear
        });

        // Check password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            console.log('Password mismatch');
            return res.status(400).json({ message: 'Invalid email or password' });
        }

        // Create JWT token
        const token = jwt.sign(
            { userId: user._id, email: user.email },
            'your_jwt_secret_key_here', // Replace with a secure secret key
            { expiresIn: '1h' }
        );
        
        const responseData = {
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
                gradYear: user.gradYear,
                createdAt: user.createdAt
            }
        };
        
        console.log('Sending response:', responseData);
        console.log('=== END LOGIN DEBUG ===');

        res.status(200).json(responseData);
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Login failed', error: error.message });
    }
});

// Quiz Routes
// Get quiz dataset for a specific step
app.get('/api/quiz/:language/:stepNumber', async (req, res) => {
    try {
        const { language, stepNumber } = req.params;
        
        let dataset;
        try {
            dataset = await QuizDataset.findOne({ language, stepNumber: parseInt(stepNumber) });
        } catch (mongooseError) {
            // Fallback to in-memory storage
            return res.status(500).json({ message: 'MongoDB error, dataset not available' });
        }

        if (!dataset) {
            return res.status(404).json({ message: 'Quiz dataset not found' });
        }

        res.status(200).json(dataset);
    } catch (error) {
        console.error('Get quiz error:', error);
        res.status(500).json({ message: 'Failed to fetch quiz', error: error.message });
    }
});

// Submit quiz attempt and update progress
app.post('/api/quiz/submit', async (req, res) => {
    try {
        const { userId, language, stepNumber, answers, timeSpent } = req.body;
        
        console.log('Quiz submit - Received userId:', userId, 'type:', typeof userId, 'timeSpent:', timeSpent, 'seconds');
        
        // Ensure userId is stored as string for consistency
        const userIdString = String(userId);
        console.log('Quiz submit - Normalized userId:', userIdString);
        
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
        const answersWithDetails = [];
        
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

            // Store answers with details for review
            answersWithDetails.push({
                question: question.question,
                userAnswer: userAnswer || 'Not Answered',
                correctAnswer: question.correctAnswer,
                isCorrect,
                explanation: question.explanation || 'No explanation available'
            });
        });

        const totalQuestions = dataset.questions.length;
        const passed = score >= 12; // Pass if 12 or more out of 20

        // Update or create user progress
        let userProgress;
        try {
            console.log(`Looking for progress - userId: ${userIdString}, language: ${language}`); // Debug
            userProgress = await UserProgress.findOne({ userId: userIdString, language });
            console.log('Found user progress:', userProgress); // Debug
            
            if (!userProgress) {
                console.log('Creating new UserProgress for userId:', userIdString);
                userProgress = new UserProgress({
                    userId: userIdString,
                    language,
                    currentStep: passed ? Math.min(stepNumber + 1, 10) : stepNumber,
                    completedSteps: passed ? [stepNumber] : [],
                    quizAttempts: [{
                        stepNumber,
                        score,
                        totalQuestions,
                        passed,
                        timeSpent: timeSpent || 0, // Store time spent in minutes
                        answers: answersWithDetails,
                        attemptedAt: new Date()
                    }]
                });
            } else {
                console.log('Updating existing UserProgress');
                // Add quiz attempt
                userProgress.quizAttempts.push({
                    stepNumber,
                    score,
                    totalQuestions,
                    passed,
                    timeSpent: timeSpent || 0, // Store time spent in minutes
                    answers: answersWithDetails,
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
            console.log('Progress saved for', language, 'step:', stepNumber, 'passed:', passed, 'new currentStep:', userProgress.currentStep, 'completedSteps:', userProgress.completedSteps); // Debug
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

// Get user profile by email
app.get('/api/user/:email', async (req, res) => {
    try {
        const { email } = req.params;
        
        let user;
        try {
            user = await User.findOne({ email });
        } catch (mongooseError) {
            // Fallback to file storage
            user = users.find(u => u.email === email);
        }
        
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        
        // Return user data (excluding password)
        res.status(200).json({
            id: user._id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            course: user.course,
            section: user.section,
            college: user.college,
            gradYear: user.gradYear,
            createdAt: user.createdAt
        });
    } catch (error) {
        console.error('Get user error:', error);
        res.status(500).json({ message: 'Failed to fetch user data', error: error.message });
    }
});

// Get user progress
app.get('/api/progress/:userId/:language', async (req, res) => {
    try {
        const { userId, language } = req.params;
        
        // Ensure userId is string for consistent comparison
        const userIdString = String(userId);
        
        let progress;
        try {
            progress = await UserProgress.findOne({ userId: userIdString, language });
        } catch (mongooseError) {
            return res.status(500).json({ message: 'MongoDB error, cannot fetch progress' });
        }

        if (!progress) {
            // Return default progress if none exists
            return res.status(200).json({
                userId: userIdString,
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

// Initialize quiz datasets (for seeding the database)
app.post('/api/quiz/initialize', async (req, res) => {
    try {
        const cQuizSets = [
            {
                name: "Basics, Data Types & Operators",
                language: "C",
                stepNumber: 1,
                description: "Fundamental concepts of C programming including data types, operators, and basic syntax",
                questions: [
                    {
                        question: "Who is the father of C language?",
                        options: {
                            A: "Steve Jobs",
                            B: "James Gosling", 
                            C: "Dennis Ritchie",
                            D: "Rasmus Lerdorf"
                        },
                        correctAnswer: "C",
                        explanation: "Dennis Ritchie created C language at AT&T Bell Labs in 1972"
                    },
                    {
                        question: "Which of the following is a scalar data type?",
                        options: {
                            A: "float",
                            B: "array",
                            C: "union", 
                            D: "struct"
                        },
                        correctAnswer: "A",
                        explanation: "Scalar data types hold single values like int, float, char"
                    },
                    {
                        question: "What is the size of an int data type in 32-bit C?",
                        options: {
                            A: "1 Byte",
                            B: "2 Bytes",
                            C: "4 Bytes",
                            D: "8 Bytes"
                        },
                        correctAnswer: "C",
                        explanation: "In 32-bit systems, int is typically 4 bytes (32 bits)"
                    },
                    {
                        question: "Which operator is used to find the remainder of a division?",
                        options: {
                            A: "/",
                            B: "%",
                            C: "\\",
                            D: "#"
                        },
                        correctAnswer: "B",
                        explanation: "The modulus operator % returns the remainder of division"
                    },
                    {
                        question: "Which of the following is an invalid identifier?",
                        options: {
                            A: "_num",
                            B: "num1",
                            C: "$num",
                            D: "num_1"
                        },
                        correctAnswer: "C",
                        explanation: "Identifiers cannot start with $ in C programming"
                    },
                    {
                        question: "What is the range of a signed char?",
                        options: {
                            A: "0 to 255",
                            B: "-128 to 127",
                            C: "-32768 to 32767",
                            D: "0 to 127"
                        },
                        correctAnswer: "B",
                        explanation: "Signed char uses 1 byte with range -128 to 127"
                    },
                    {
                        question: "Which keyword is used to prevent any changes to a variable?",
                        options: {
                            A: "static",
                            B: "immutable",
                            C: "const",
                            D: "volatile"
                        },
                        correctAnswer: "C",
                        explanation: "const keyword makes variables read-only"
                    },
                    {
                        question: "What is the result of 5 / 2 in C?",
                        options: {
                            A: "2.5",
                            B: "2",
                            C: "3",
                            D: "2.0"
                        },
                        correctAnswer: "B",
                        explanation: "Integer division truncates the decimal part"
                    },
                    {
                        question: "Which of the following is a logical NOT operator?",
                        options: {
                            A: "!",
                            B: "!=",
                            C: "&&",
                            D: "||"
                        },
                        correctAnswer: "A",
                        explanation: "! is the logical NOT operator in C"
                    },
                    {
                        question: "The sizeof operator returns the size in:",
                        options: {
                            A: "Bits",
                            B: "Bytes",
                            C: "Words",
                            D: "Kilobytes"
                        },
                        correctAnswer: "B",
                        explanation: "sizeof operator returns size in bytes"
                    },
                    {
                        question: "Which format specifier is used for a double?",
                        options: {
                            A: "%f",
                            B: "%d",
                            C: "%lf",
                            D: "%c"
                        },
                        correctAnswer: "C",
                        explanation: "%lf is the format specifier for double in printf"
                    },
                    {
                        question: "The default value of a local variable is:",
                        options: {
                            A: "0",
                            B: "1",
                            C: "Garbage",
                            D: "NULL"
                        },
                        correctAnswer: "C",
                        explanation: "Local variables contain garbage values if not initialized"
                    },
                    {
                        question: "Which operator has the highest precedence?",
                        options: {
                            A: "+",
                            B: "*",
                            C: "()",
                            D: "="
                        },
                        correctAnswer: "C",
                        explanation: "Parentheses have the highest precedence"
                    },
                    {
                        question: "Which of the following is a ternary operator?",
                        options: {
                            A: "?:",
                            B: "if-else",
                            C: "&&",
                            D: "++"
                        },
                        correctAnswer: "A",
                        explanation: "?: is the ternary conditional operator"
                    },
                    {
                        question: "What is the value of x if x = (2, 3, 4)?",
                        options: {
                            A: "2",
                            B: "3",
                            C: "4",
                            D: "Error"
                        },
                        correctAnswer: "C",
                        explanation: "Comma operator evaluates left to right, returns rightmost value"
                    },
                    {
                        question: "How do you write a single-line comment?",
                        options: {
                            A: "#",
                            B: "//",
                            C: "/*",
                            D: "--"
                        },
                        correctAnswer: "B",
                        explanation: "// is used for single-line comments in C"
                    },
                    {
                        question: "Which header file is needed for printf()?",
                        options: {
                            A: "conio.h",
                            B: "stdlib.h",
                            C: "stdio.h",
                            D: "math.h"
                        },
                        correctAnswer: "C",
                        explanation: "stdio.h contains printf function declaration"
                    },
                    {
                        question: "Explicit type conversion is also known as:",
                        options: {
                            A: "Casting",
                            B: "Masking",
                            C: "Parsing",
                            D: "Mapping"
                        },
                        correctAnswer: "A",
                        explanation: "Type casting is explicit type conversion"
                    },
                    {
                        question: "What is the output of printf(\"%d\", 012);? (Octal check)",
                        options: {
                            A: "12",
                            B: "10",
                            C: "8",
                            D: "14"
                        },
                        correctAnswer: "B",
                        explanation: "012 is octal, which equals 10 in decimal"
                    },
                    {
                        question: "Which is not a keyword in C?",
                        options: {
                            A: "auto",
                            B: "main",
                            C: "case",
                            D: "register"
                        },
                        correctAnswer: "B",
                        explanation: "main is a function name, not a keyword"
                    }
                ]
            },
            {
                name: "Control Flow (If, Switch, Loops)",
                language: "C",
                stepNumber: 2,
                description: "Control flow statements including conditional statements and loops",
                questions: [
                    {
                        question: "Which loop is guaranteed to execute at least once?",
                        options: {
                            A: "for",
                            B: "while",
                            C: "do-while",
                            D: "None"
                        },
                        correctAnswer: "C",
                        explanation: "do-while loop executes the body first, then checks condition"
                    },
                    {
                        question: "The switch statement only accepts which types?",
                        options: {
                            A: "float",
                            B: "int/char",
                            C: "string",
                            D: "double"
                        },
                        correctAnswer: "B",
                        explanation: "switch only works with integer types (int, char, enum)"
                    },
                    {
                        question: "Keyword used to exit a loop immediately:",
                        options: {
                            A: "continue",
                            B: "goto",
                            C: "break",
                            D: "return"
                        },
                        correctAnswer: "C",
                        explanation: "break statement exits the loop immediately"
                    },
                    {
                        question: "What happens if a break is missing in a switch case?",
                        options: {
                            A: "Error",
                            B: "Program stops",
                            C: "Fall-through",
                            D: "Skips next case"
                        },
                        correctAnswer: "C",
                        explanation: "Without break, execution falls through to the next case"
                    },
                    {
                        question: "Which is an entry-controlled loop?",
                        options: {
                            A: "do-while",
                            B: "while",
                            C: "Both",
                            D: "None"
                        },
                        correctAnswer: "B",
                        explanation: "while loop checks condition before entering the loop"
                    },
                    {
                        question: "Infinite loop syntax:",
                        options: {
                            A: "for(;;)",
                            B: "while(1)",
                            C: "Both",
                            D: "None"
                        },
                        correctAnswer: "C",
                        explanation: "Both for(;;) and while(1) create infinite loops"
                    },
                    {
                        question: "The continue statement takes execution to:",
                        options: {
                            A: "End of program",
                            B: "Next iteration",
                            C: "Outside loop",
                            D: "Previous loop"
                        },
                        correctAnswer: "B",
                        explanation: "continue skips to the next iteration of the loop"
                    },
                    {
                        question: "What is the result of if(0)?",
                        options: {
                            A: "True",
                            B: "False",
                            C: "Error",
                            D: "Depends on compiler"
                        },
                        correctAnswer: "B",
                        explanation: "0 is considered false in C conditional statements"
                    },
                    {
                        question: "How many times will for(i=0; i<5; i++); execute its body?",
                        options: {
                            A: "5",
                            B: "6",
                            C: "0",
                            D: "1"
                        },
                        correctAnswer: "C",
                        explanation: "The semicolon after for creates an empty body, so it executes 0 times for the actual code"
                    },
                    {
                        question: "The goto statement requires a:",
                        options: {
                            A: "Variable",
                            B: "Function",
                            C: "Label",
                            D: "Pointer"
                        },
                        correctAnswer: "C",
                        explanation: "goto requires a label to jump to"
                    },
                    {
                        question: "Can we have a switch inside a switch?",
                        options: {
                            A: "Yes",
                            B: "No",
                            C: "Only in C99",
                            D: "Only for int"
                        },
                        correctAnswer: "A",
                        explanation: "Nested switch statements are allowed in C"
                    },
                    {
                        question: "Which operator is used in if to check equality?",
                        options: {
                            A: "=",
                            B: "==",
                            C: "!=",
                            D: "==="
                        },
                        correctAnswer: "B",
                        explanation: "== is the equality comparison operator"
                    },
                    {
                        question: "Loop that uses initialization, condition, and increment in one line:",
                        options: {
                            A: "while",
                            B: "do-while",
                            C: "for",
                            D: "foreach"
                        },
                        correctAnswer: "C",
                        explanation: "for loop combines initialization, condition, and increment"
                    },
                    {
                        question: "What is the boolean value of -1 in C?",
                        options: {
                            A: "True",
                            B: "False",
                            C: "NULL",
                            D: "Garbage"
                        },
                        correctAnswer: "A",
                        explanation: "Any non-zero value is considered true in C"
                    },
                    {
                        question: "Maximum number of else if blocks allowed:",
                        options: {
                            A: "1",
                            B: "10",
                            C: "255",
                            D: "No limit"
                        },
                        correctAnswer: "D",
                        explanation: "There is no limit to the number of else if blocks"
                    },
                    {
                        question: "default case in switch is:",
                        options: {
                            A: "Mandatory",
                            B: "Optional",
                            C: "Must be at end",
                            D: "Must be at start"
                        },
                        correctAnswer: "B",
                        explanation: "default case is optional in switch statements"
                    },
                    {
                        question: "Which loop is better when the number of iterations is known?",
                        options: {
                            A: "while",
                            B: "do-while",
                            C: "for",
                            D: "goto"
                        },
                        correctAnswer: "C",
                        explanation: "for loop is preferred when iteration count is known"
                    },
                    {
                        question: "Syntax if(x = 5) results in:",
                        options: {
                            A: "True",
                            B: "False",
                            C: "Error",
                            D: "Depends on compiler"
                        },
                        correctAnswer: "A",
                        explanation: "Assignment returns the assigned value (5), which is true"
                    },
                    {
                        question: "To skip one iteration, we use:",
                        options: {
                            A: "break",
                            B: "continue",
                            C: "exit",
                            D: "return"
                        },
                        correctAnswer: "B",
                        explanation: "continue skips the current iteration"
                    }
                ]
            }
        ];

        try {
            // Clear existing datasets first
            await QuizDataset.deleteMany({ language: "C" });
            await QuizDataset.insertMany(cQuizSets.slice(0, 2));
            console.log('C quiz datasets initialized successfully (Steps 1-2 only)');
        } catch (error) {
            console.error('Error initializing quiz datasets:', error.message);
        }

        res.status(200).json({ message: 'Quiz datasets initialized successfully' });
    } catch (error) {
        console.error('Initialize quiz error:', error);
        res.status(500).json({ message: 'Failed to initialize quiz datasets', error: error.message });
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

// Get available steps to see which ones need questions
app.get('/api/quiz/status/:language', async (req, res) => {
    try {
        const { language } = req.params;
        
        try {
            const quizzes = await QuizDataset.find({ language }).sort({ stepNumber: 1 });
            
            const availableSteps = quizzes.map(q => q.stepNumber);
            const allSteps = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
            const missingSteps = allSteps.filter(step => !availableSteps.includes(step));

            res.status(200).json({
                language,
                availableSteps,
                missingSteps,
                totalAvailable: availableSteps.length,
                totalMissing: missingSteps.length,
                message: missingSteps.length > 0 
                    ? `Steps ${missingSteps.join(', ')} need questions added`
                    : 'All steps have questions'
            });

        } catch (mongooseError) {
            console.error('MongoDB error:', mongooseError.message);
            res.status(500).json({ message: 'Failed to fetch quiz status' });
        }

    } catch (error) {
        console.error('Quiz status error:', error);
        res.status(500).json({ message: 'Failed to get quiz status', error: error.message });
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

// Delete a specific quiz step
app.delete('/api/quiz/delete-step/:language/:stepNumber', async (req, res) => {
    try {
        const { language, stepNumber } = req.params;
        
        try {
            const result = await QuizDataset.deleteOne({ 
                language, 
                stepNumber: parseInt(stepNumber) 
            });
            
            if (result.deletedCount > 0) {
                res.status(200).json({ 
                    message: `Successfully deleted ${language} step ${stepNumber}`,
                    deletedCount: result.deletedCount
                });
            } else {
                res.status(404).json({ 
                    message: `Step ${stepNumber} not found for language ${language}` 
                });
            }

        } catch (mongooseError) {
            console.error('MongoDB delete error:', mongooseError.message);
            res.status(500).json({ message: 'Failed to delete quiz step' });
        }

    } catch (error) {
        console.error('Delete step error:', error);
        res.status(500).json({ message: 'Failed to delete step', error: error.message });
    }
});

// Protected Route Example
app.get('/api/dashboard', (req, res) => {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
        return res.status(401).json({ message: 'No token provided' });
    }

    try {
        const decoded = jwt.verify(token, 'your_jwt_secret_key_here');
        res.status(200).json({ message: 'Welcome to dashboard', user: decoded });
    } catch (error) {
        res.status(401).json({ message: 'Invalid token' });
    }
});

// Debug endpoint to list ALL UserProgress documents
app.get('/api/debug/all-progress', async (req, res) => {
    try {
        const allProgress = await UserProgress.find({});
        
        res.json({
            totalCount: allProgress.length,
            documents: allProgress.map(p => ({
                id: p._id.toString(),
                userId: p.userId,
                userIdType: typeof p.userId,
                language: p.language,
                currentStep: p.currentStep,
                completedSteps: p.completedSteps,
                quizAttemptsCount: p.quizAttempts?.length
            }))
        });
    } catch (error) {
        console.error('Debug all-progress error:', error);
        res.status(500).json({ error: error.message });
    }
});
app.get('/api/debug/progress/:email', async (req, res) => {
    try {
        const { email } = req.params;
        
        // Find user
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        
        // Get all progress for this user
        const allProgress = await UserProgress.find({ userId: user._id.toString() });
        
        res.json({
            user: {
                id: user._id.toString(),
                email: user.email,
                idType: typeof user._id.toString()
            },
            progressCount: allProgress.length,
            allProgress: allProgress.map(p => ({
                language: p.language,
                userId: p.userId,
                userIdType: typeof p.userId,
                currentStep: p.currentStep,
                completedSteps: p.completedSteps,
                quizAttemptsCount: p.quizAttempts?.length
            }))
        });
    } catch (error) {
        console.error('Debug endpoint error:', error);
        res.status(500).json({ error: error.message });
    }
});
app.get('/api/performance/comprehensive/:email', async (req, res) => {
    try {
        const { email } = req.params;
        
        // Get user from database
        let user;
        try {
            user = await User.findOne({ email });
            console.log('Performance API - Found user:', user ? { id: user._id, email: user.email } : 'Not found');
        } catch (mongooseError) {
            return res.status(500).json({ message: 'MongoDB error, cannot find user' });
        }
        
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        
        // Fetch progress data for all languages
        const languages = ['C', 'Java', 'Python', 'DSA_C'];
        const progressData = {};
        let totalTests = 0;
        let totalScore = 0;
        let allRecentActivities = [];
        
        for (const language of languages) {
            try {
                // Convert user._id to string to match the stored userId type
                const userIdString = user._id.toString();
                console.log(`Querying UserProgress for userId: ${userIdString}, language: ${language}`);
                const progress = await UserProgress.findOne({ userId: userIdString, language });
                console.log(`Found progress for ${language}:`, progress ? { 
                    completedSteps: progress.completedSteps, 
                    currentStep: progress.currentStep,
                    quizAttemptsCount: progress.quizAttempts?.length 
                } : 'No progress found');
                
                if (progress) {
                    progressData[language] = progress;
                    
                    // Calculate statistics
                    if (progress.quizAttempts && progress.quizAttempts.length > 0) {
                        totalTests += progress.quizAttempts.length;
                        const passedAttempts = progress.quizAttempts.filter(attempt => attempt.passed === true);
                        
                        // Calculate per-step attempt counts (for all attempts, not just passed)
                        const stepAttemptCounts = {};
                        progress.quizAttempts.forEach(attempt => {
                            const step = attempt.stepNumber || 1;
                            if (!stepAttemptCounts[step]) {
                                stepAttemptCounts[step] = { total: 0, passed: 0, attemptNumber: 0 };
                            }
                            stepAttemptCounts[step].total++;
                            if (attempt.passed) {
                                stepAttemptCounts[step].passed++;
                            }
                        });
                        
                        // Sort attempts by date and assign attempt numbers
                        const sortedAttempts = [...progress.quizAttempts].sort((a, b) => 
                            new Date(a.attemptedAt || a.createdAt || 0) - new Date(b.attemptedAt || b.createdAt || 0)
                        );
                        
                        const attemptNumberMap = {};
                        sortedAttempts.forEach((attempt, index) => {
                            const step = attempt.stepNumber || 1;
                            if (!attemptNumberMap[step]) {
                                attemptNumberMap[step] = 0;
                            }
                            attemptNumberMap[step]++;
                            // Store the attempt number on the attempt object
                            attempt.attemptNumber = attemptNumberMap[step];
                        });
                        
                        // Add ALL attempts to recent activity (not just passed)
                        progress.quizAttempts.forEach(attempt => {
                            const step = attempt.stepNumber || 1;
                            const percentageScore = Math.round((attempt.score / attempt.totalQuestions) * 100);
                            
                            if (attempt.passed) {
                                totalScore += percentageScore;
                            }
                            
                            allRecentActivities.push({
                                track: language,
                                step: step,
                                score: attempt.score || 0,
                                total: attempt.totalQuestions || 100,
                                passed: attempt.passed || false,
                                attemptNumber: attempt.attemptNumber || 1,
                                totalAttemptsForStep: stepAttemptCounts[step]?.total || 1,
                                timeSpent: attempt.timeSpent || 0, // Include time spent in minutes
                                createdAt: attempt.attemptedAt || attempt.createdAt || new Date().toISOString()
                            });
                        });
                    }
                }
            } catch (error) {
                console.error(`Error fetching progress for ${language}:`, error);
            }
        }
        
        // Sort recent activities by date
        allRecentActivities.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        
        // Calculate track-specific data
        const trackData = {};
        const stepNames = {
            'C': [
                "Basics, Data Types & Operators",
                "Control Flow (If, Switch, Loops)",
                "Functions and Scope",
                "Arrays and Strings",
                "Pointers (Part 1)",
                "Pointers (Advanced) and Memory Allocation",
                "Structures and Unions",
                "File Handling",
                "Preprocessor and Macros",
                "Advanced Topics and Miscellaneous"
            ],
            'Java': [
                "Java Basics & JVM Architecture",
                "Operators & Control Statements",
                "Object-Oriented Programming (Classes & Objects)",
                "Strings, Arrays & Wrappers",
                "Exception Handling",
                "Collections Framework",
                "Multithreading",
                "I/O Streams & File Handling",
                "Java 8+ Features",
                "JDBC & Advanced Concepts"
            ],
            'Python': [
                "Python Basics & Variables",
                "Operators & Control Flow",
                "Data Structures (Lists & Tuples)",
                "Dictionaries & Sets",
                "Functions & Modules",
                "Object-Oriented Programming (OOP)",
                "Exceptions & File Handling",
                "Libraries (NumPy, Pandas, Matplotlib)",
                "Advanced Topics (Decorators, Iterators, RegEx)",
                "General Trivia & PEP 8"
            ],
            'DSA_C': [
                "Arrays & Pointers",
                "Singly Linked Lists",
                "Doubly & Circular Lists",
                "Stacks",
                "Queues (Linear & Circular)",
                "Binary Trees & BST",
                "Sorting Algorithms",
                "Searching & Hashing",
                "Graphs",
                "Algorithms & Complexity"
            ]
        };
        
        for (const language of languages) {
            const progress = progressData[language];
            const maxSteps = language === 'DSA_C' ? 10 : 10; // Adjust based on your actual step counts
            
            if (progress) {
                const completedSteps = progress.completedSteps || [];
                const currentStep = progress.currentStep || 1;
                const progressPercentage = Math.round((completedSteps.length / maxSteps) * 100);
                
                // Calculate average score for this language (only passed tests)
                const languageAttempts = progress.quizAttempts || [];
                const passedAttempts = languageAttempts.filter(attempt => attempt.passed === true);
                const averageScore = passedAttempts.length > 0 
                    ? Math.round(passedAttempts.reduce((sum, attempt) => sum + Math.round((attempt.score / attempt.totalQuestions) * 100), 0) / passedAttempts.length)
                    : 0;
                
                // Find strongest topic (most recent completed step)
                const strongestTopic = completedSteps.length > 0 
                    ? stepNames[language][completedSteps[completedSteps.length - 1] - 1] || 'Unknown'
                    : 'Not Started';
                
                trackData[language] = {
                    progress: completedSteps.length,
                    maxSteps,
                    progressPercentage,
                    averageScore,
                    strongestTopic,
                    totalTests: languageAttempts.length
                };
            } else {
                trackData[language] = {
                    progress: 0,
                    maxSteps,
                    progressPercentage: 0,
                    averageScore: 0,
                    strongestTopic: 'Not Started',
                    totalTests: 0
                };
            }
        }
        
        // Calculate overall statistics
        const overallCompletion = Math.round(
            Object.values(trackData).reduce((sum, track) => sum + track.progressPercentage, 0) / languages.length
        );
        // Count only passed tests for overall average
        let totalPassedTests = 0;
        for (const language of languages) {
            const progress = progressData[language];
            if (progress?.quizAttempts) {
                totalPassedTests += progress.quizAttempts.filter(attempt => attempt.passed === true).length;
            }
        }
        const averageScore = totalPassedTests > 0 ? Math.round(totalScore / totalPassedTests) : 0;
        
        // Determine placement readiness
        let placementReadiness = 'Red';
        if (overallCompletion >= 80 && averageScore >= 85) {
            placementReadiness = 'Green';
        } else if (overallCompletion >= 60 && averageScore >= 70) {
            placementReadiness = 'Yellow';
        }
        
        // Find focus areas (lowest performing tracks) - exclude strongest track
        const strongestTrack = Object.entries(trackData)
            .reduce((best, [track, data]) => 
                data.averageScore > (best.score || 0) ? { track, score: data.averageScore } : best, 
                { track: 'None', score: 0 }
            ).track;
        
        const focusAreas = Object.entries(trackData)
            .filter(([track, data]) => 
                track !== strongestTrack && 
                (data.progressPercentage < 50 || data.averageScore < 70)
            )
            .map(([track, _]) => track);
        
        const comprehensiveData = {
            summary: {
                overallCompletion,
                averageScore,
                currentStreak: Math.max(...Object.values(trackData).map(t => t.totalTests), 0),
                globalRank: { rank: 1, percentile: 95 } // Mock ranking data
            },
            trackData,
            skillAnalysis: {
                placementReadiness,
                focusAreas,
                strongestTrack,
                trackAnalysis: Object.fromEntries(
                    Object.entries(trackData).map(([track, data]) => [track, { averageScore: data.averageScore }])
                )
            },
            recentActivity: allRecentActivities.slice(0, 10)
        };
        
        console.log('Performance API - Returning trackData:', JSON.stringify(trackData, null, 2));
        
        res.json(comprehensiveData);
    } catch (error) {
        console.error('Error fetching comprehensive performance:', error);
        res.status(500).json({ message: 'Failed to fetch performance data' });
    }
});

// Get wrong answers for review
app.get('/api/quiz/review/:userId/:language/:stepNumber', async (req, res) => {
    try {
        const { userId, language, stepNumber } = req.params;
        const userIdString = String(userId);
        
        console.log(`Review request - userId: ${userIdString}, language: ${language}, step: ${stepNumber}`);
        
        // Find user progress
        const userProgress = await UserProgress.findOne({ userId: userIdString, language });
        
        if (!userProgress || !userProgress.quizAttempts || userProgress.quizAttempts.length === 0) {
            return res.status(404).json({ message: 'No quiz attempts found for this step' });
        }
        
        // Find attempts for this specific step
        const stepAttempts = userProgress.quizAttempts.filter(
            attempt => attempt.stepNumber === parseInt(stepNumber)
        );
        
        if (stepAttempts.length === 0) {
            return res.status(404).json({ message: 'No attempts found for this step' });
        }
        
        // Get the most recent attempt
        const latestAttempt = stepAttempts.sort((a, b) => 
            new Date(b.attemptedAt || 0) - new Date(a.attemptedAt || 0)
        )[0];
        
        // Calculate wrong answers count
        const totalQuestions = latestAttempt.totalQuestions || 20;
        const score = latestAttempt.score || 0;
        const wrongAnswersCount = totalQuestions - score;
        
        // Filter only wrong answers from stored answers
        let wrongAnswers = [];
        if (latestAttempt.answers && latestAttempt.answers.length > 0) {
            wrongAnswers = latestAttempt.answers.filter(a => !a.isCorrect);
        }
        
        console.log(`Found ${wrongAnswers.length} wrong answers for review (calculated: ${wrongAnswersCount})`);
        
        // Fetch the quiz dataset to get answer options
        let questionOptions = {};
        try {
            const dataset = await QuizDataset.findOne({ 
                language, 
                stepNumber: parseInt(stepNumber) 
            });
            if (dataset && dataset.questions) {
                dataset.questions.forEach(q => {
                    questionOptions[q.question] = q.options;
                });
            }
        } catch (e) {
            console.log('Could not fetch quiz dataset for options:', e.message);
        }
        
        res.json({
            language,
            stepNumber: parseInt(stepNumber),
            attemptDate: latestAttempt.attemptedAt,
            score: latestAttempt.score,
            totalQuestions: latestAttempt.totalQuestions,
            wrongAnswersCount: wrongAnswers.length > 0 ? wrongAnswers.length : wrongAnswersCount,
            wrongAnswers: wrongAnswers.map(wa => ({
                question: wa.question,
                userAnswer: wa.userAnswer,
                correctAnswer: wa.correctAnswer,
                explanation: wa.explanation,
                options: questionOptions[wa.question] || null
            }))
        });
        
    } catch (error) {
        console.error('Review fetch error:', error);
        res.status(500).json({ message: 'Failed to fetch review data', error: error.message });
    }
});

// Professor Routes
// Register Professor
app.post('/api/professor/register', async (req, res) => {
    try {
        const { firstName, lastName, department, designation, empId, email, college, password } = req.body;
        
        console.log('=== PROFESSOR REGISTRATION DEBUG ===');
        console.log('Received data:', { firstName, lastName, department, designation, empId, email, college });

        // Check if professor already exists
        let existingProfessor;
        try {
            existingProfessor = await Professor.findOne({ email });
        } catch (mongooseError) {
            console.error('MongoDB find error:', mongooseError.message);
        }

        if (existingProfessor) {
            return res.status(400).json({ message: 'Professor with this email already exists' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Generate unique room code
        let roomCode;
        try {
            roomCode = await generateUniqueRoomCode();
            console.log('Generated room code:', roomCode);
        } catch (error) {
            console.error('Failed to generate room code:', error.message);
            return res.status(500).json({ message: 'Failed to generate room code: ' + error.message });
        }

        // Create new professor
        const newProfessor = {
            firstName,
            lastName,
            department,
            designation,
            empId,
            email,
            college,
            password: hashedPassword,
            roomCode,
            createdAt: new Date()
        };
        
        console.log('Creating professor with data:', newProfessor);

        let savedProfessor;
        try {
            const professor = new Professor(newProfessor);
            savedProfessor = await professor.save();
            console.log('Professor saved to MongoDB successfully');
            console.log('Saved professor ID:', savedProfessor._id);
            console.log('Saved professor roomCode:', savedProfessor.roomCode);
        } catch (mongooseError) {
            console.error('MongoDB save error:', mongooseError.message);
            console.error('Full error:', mongooseError);
            return res.status(500).json({ message: 'Failed to save professor to database: ' + mongooseError.message });
        }
        
        console.log('=== END PROFESSOR REGISTRATION DEBUG ===');

        res.status(201).json({ 
            message: 'Professor registered successfully',
            roomCode: savedProfessor.roomCode,
            professor: {
                id: savedProfessor._id,
                firstName: savedProfessor.firstName,
                lastName: savedProfessor.lastName,
                email: savedProfessor.email,
                roomCode: savedProfessor.roomCode
            }
        });
    } catch (error) {
        console.error('Professor registration error:', error);
        res.status(500).json({ message: 'Registration failed', error: error.message });
    }
});

// Login Professor
app.post('/api/professor/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        console.log('=== PROFESSOR LOGIN DEBUG ===');
        console.log('Login attempt for email:', email);

        // Find professor by email
        let professor;
        try {
            professor = await Professor.findOne({ email });
            console.log('Found professor in MongoDB:', professor ? 'YES' : 'NO');
        } catch (mongooseError) {
            console.error('MongoDB find error:', mongooseError.message);
            return res.status(500).json({ message: 'Database error' });
        }

        if (!professor) {
            console.log('Professor not found');
            return res.status(400).json({ message: 'Invalid email or password' });
        }
        
        console.log('Professor data found:', {
            id: professor._id,
            firstName: professor.firstName,
            lastName: professor.lastName,
            email: professor.email,
            department: professor.department,
            designation: professor.designation,
            college: professor.college
        });

        // Check password
        const isMatch = await bcrypt.compare(password, professor.password);
        if (!isMatch) {
            console.log('Password mismatch');
            return res.status(400).json({ message: 'Invalid email or password' });
        }

        // Create JWT token
        const token = jwt.sign(
            { professorId: professor._id, email: professor.email },
            'your_jwt_secret_key_here',
            { expiresIn: '1h' }
        );
        
        const responseData = {
            message: 'Login successful',
            token,
            user: {
                id: professor._id,
                firstName: professor.firstName,
                lastName: professor.lastName,
                email: professor.email,
                department: professor.department,
                designation: professor.designation,
                empId: professor.empId,
                college: professor.college,
                roomCode: professor.roomCode,
                createdAt: professor.createdAt
            }
        };
        
        console.log('Sending response:', responseData);
        console.log('=== END PROFESSOR LOGIN DEBUG ===');

        res.status(200).json(responseData);
    } catch (error) {
        console.error('Professor login error:', error);
        res.status(500).json({ message: 'Login failed', error: error.message });
    }
});

// Mock Assessment Routes

// Get professor questions by room code (for students)
app.get('/api/professor/questions/:roomCode', async (req, res) => {
    try {
        const { roomCode } = req.params;
        
        // Validate room code format
        if (!roomCode || roomCode.length !== 6) {
            return res.status(400).json({ message: 'Invalid room code format. Must be 6 characters.' });
        }
        
        // Find professor by room code
        const professor = await Professor.findOne({ roomCode });
        if (!professor) {
            return res.status(404).json({ message: 'Invalid room code. Professor not found.' });
        }
        
        // Get all questions for this professor
        const questions = await ProfessorQuestion.find({ professorId: professor._id })
            .select('-correctAnswer') // Don't send correct answers to students
            .sort({ createdAt: -1 });
        
        res.status(200).json({
            roomCode,
            professorName: `${professor.firstName} ${professor.lastName}`,
            totalQuestions: questions.length,
            questions: questions.map(q => ({
                id: q._id,
                question: q.question,
                options: q.options
            }))
        });
    } catch (error) {
        console.error('Get questions by room code error:', error);
        res.status(500).json({ message: 'Failed to fetch questions', error: error.message });
    }
});

// Add question to professor's question bank (protected)
app.post('/api/professor/questions', async (req, res) => {
    try {
        const { professorId, roomCode, question, options, correctAnswer } = req.body;
        
        // Validate required fields
        if (!professorId || !roomCode || !question || !options || !correctAnswer) {
            return res.status(400).json({ 
                message: 'Missing required fields: professorId, roomCode, question, options, correctAnswer' 
            });
        }
        
        // Validate options structure
        const requiredOptions = ['A', 'B', 'C', 'D'];
        for (const option of requiredOptions) {
            if (!options[option]) {
                return res.status(400).json({ 
                    message: `Each question must have options for A, B, C, D. Missing option: ${option}` 
                });
            }
        }
        
        // Validate correct answer
        if (!requiredOptions.includes(correctAnswer)) {
            return res.status(400).json({ 
                message: 'Correct answer must be one of: A, B, C, D' 
            });
        }
        
        // Verify professor exists and room code matches
        const professor = await Professor.findOne({ _id: professorId, roomCode });
        if (!professor) {
            return res.status(404).json({ message: 'Professor or room code not found' });
        }
        
        // Create new question
        const newQuestion = new ProfessorQuestion({
            professorId,
            roomCode,
            question,
            options,
            correctAnswer,
            createdAt: new Date()
        });
        
        await newQuestion.save();
        
        res.status(201).json({
            message: 'Question added successfully',
            questionId: newQuestion._id
        });
    } catch (error) {
        console.error('Add question error:', error);
        res.status(500).json({ message: 'Failed to add question', error: error.message });
    }
});

// Delete question from professor's question bank
app.delete('/api/professor/questions/:questionId', async (req, res) => {
    try {
        const { questionId } = req.params;
        const { professorId } = req.body;
        
        if (!professorId) {
            return res.status(400).json({ message: 'Professor ID is required' });
        }
        
        // Find and delete question (ensuring it belongs to the professor)
        const result = await ProfessorQuestion.findOneAndDelete({
            _id: questionId,
            professorId
        });
        
        if (!result) {
            return res.status(404).json({ message: 'Question not found or access denied' });
        }
        
        res.status(200).json({ message: 'Question deleted successfully' });
    } catch (error) {
        console.error('Delete question error:', error);
        res.status(500).json({ message: 'Failed to delete question', error: error.message });
    }
});

// Get professor's questions (for professor dashboard)
app.get('/api/professor/questions', async (req, res) => {
    try {
        const { professorId } = req.query;
        
        if (!professorId) {
            return res.status(400).json({ message: 'Professor ID is required' });
        }
        
        const questions = await ProfessorQuestion.find({ professorId })
            .sort({ createdAt: -1 });
        
        res.status(200).json({
            totalQuestions: questions.length,
            questions: questions.map(q => ({
                id: q._id,
                question: q.question,
                options: q.options,
                correctAnswer: q.correctAnswer,
                createdAt: q.createdAt
            }))
        });
    } catch (error) {
        console.error('Get professor questions error:', error);
        res.status(500).json({ message: 'Failed to fetch questions', error: error.message });
    }
});

// Submit mock assessment
app.post('/api/mock-assessment/submit', async (req, res) => {
    try {
        const { studentId, roomCode, answers } = req.body;
        
        if (!studentId || !roomCode || !answers || !Array.isArray(answers)) {
            return res.status(400).json({ 
                message: 'Missing required fields: studentId, roomCode, answers (array)' 
            });
        }
        
        // Find professor by room code
        const professor = await Professor.findOne({ roomCode });
        if (!professor) {
            return res.status(404).json({ message: 'Invalid room code' });
        }
        
        // Get all questions for this room code
        const questions = await ProfessorQuestion.find({ roomCode });
        if (questions.length === 0) {
            return res.status(404).json({ message: 'No questions found for this room code' });
        }
        
        // Calculate score
        let score = 0;
        const answersWithDetails = [];
        
        // Create a map of questionId to question data
        const questionMap = new Map();
        questions.forEach(q => {
            questionMap.set(q._id.toString(), q);
        });
        
        // Check each answer
        answers.forEach(answer => {
            const question = questionMap.get(answer.questionId);
            if (question) {
                const isCorrect = answer.selectedOption === question.correctAnswer;
                if (isCorrect) score++;
                
                answersWithDetails.push({
                    questionId: answer.questionId,
                    selectedOption: answer.selectedOption,
                    isCorrect,
                    correctAnswer: question.correctAnswer
                });
            }
        });
        
        // Save result
        const result = new MockAssessmentResult({
            studentId,
            roomCode,
            professorId: professor._id,
            answers: answers.map(a => ({
                questionId: a.questionId,
                selectedOption: a.selectedOption
            })),
            score,
            totalQuestions: questions.length,
            submittedAt: new Date()
        });
        
        await result.save();
        
        // Return success message (score is NOT returned to student)
        res.status(200).json({
            message: 'Assessment submitted successfully',
            submittedAt: result.submittedAt
        });
    } catch (error) {
        console.error('Submit mock assessment error:', error);
        res.status(500).json({ message: 'Failed to submit assessment', error: error.message });
    }
});

// Get mock assessment results by room code (for professors)
app.get('/api/mock-assessment/results/:roomCode', async (req, res) => {
    try {
        const { roomCode } = req.params;
        const { professorId } = req.query;
        
        if (!roomCode) {
            return res.status(400).json({ message: 'Room code is required' });
        }
        
        // Find professor by room code
        const professor = await Professor.findOne({ roomCode });
        if (!professor) {
            return res.status(404).json({ message: 'Invalid room code' });
        }
        
        // If professorId provided, verify it matches
        if (professorId && professor._id.toString() !== professorId) {
            return res.status(403).json({ message: 'Access denied. Room code does not match professor.' });
        }
        
        // Get all results for this room code
        const results = await MockAssessmentResult.find({ roomCode })
            .populate('studentId', 'firstName lastName email')
            .sort({ submittedAt: -1 });
        
        // Get total questions count
        const totalQuestions = await ProfessorQuestion.countDocuments({ roomCode });
        
        // Format results
        const formattedResults = results.map(r => ({
            id: r._id,
            studentName: r.studentId ? `${r.studentId.firstName} ${r.studentId.lastName}` : 'Unknown',
            studentEmail: r.studentId ? r.studentId.email : 'Unknown',
            score: r.score,
            totalQuestions: r.totalQuestions,
            percentage: Math.round((r.score / r.totalQuestions) * 100),
            submittedAt: r.submittedAt
        }));
        
        // Calculate statistics
        const stats = {
            totalSubmissions: results.length,
            totalQuestions,
            averageScore: results.length > 0 
                ? Math.round(results.reduce((sum, r) => sum + r.score, 0) / results.length)
                : 0,
            highestScore: results.length > 0 
                ? Math.max(...results.map(r => r.score))
                : 0,
            lowestScore: results.length > 0
                ? Math.min(...results.map(r => r.score))
                : 0
        };
        
        res.status(200).json({
            roomCode,
            professorName: `${professor.firstName} ${professor.lastName}`,
            stats,
            results: formattedResults
        });
    } catch (error) {
        console.error('Get mock assessment results error:', error);
        res.status(500).json({ message: 'Failed to fetch results', error: error.message });
    }
});

// Debug endpoint to check professor data
app.get('/api/debug/professor/:email', async (req, res) => {
    try {
        const { email } = req.params;
        const professor = await Professor.findOne({ email });
        
        if (!professor) {
            return res.status(404).json({ message: 'Professor not found' });
        }
        
        res.status(200).json({
            id: professor._id,
            firstName: professor.firstName,
            lastName: professor.lastName,
            email: professor.email,
            roomCode: professor.roomCode,
            hasRoomCode: !!professor.roomCode,
            roomCodeType: typeof professor.roomCode
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get or generate room code for professor (for existing professors without room code)
app.post('/api/professor/generate-room-code', async (req, res) => {
    try {
        const { professorId } = req.body;
        
        if (!professorId) {
            return res.status(400).json({ message: 'Professor ID is required' });
        }
        
        // Find professor
        const professor = await Professor.findById(professorId);
        if (!professor) {
            return res.status(404).json({ message: 'Professor not found' });
        }
        
        // If already has room code, return it
        if (professor.roomCode) {
            return res.status(200).json({
                message: 'Room code already exists',
                roomCode: professor.roomCode
            });
        }
        
        // Generate new unique room code
        let roomCode;
        try {
            roomCode = await generateUniqueRoomCode();
        } catch (error) {
            return res.status(500).json({ message: 'Failed to generate unique room code' });
        }
        
        // Update professor with room code
        professor.roomCode = roomCode;
        await professor.save();
        
        res.status(200).json({
            message: 'Room code generated successfully',
            roomCode: roomCode
        });
    } catch (error) {
        console.error('Generate room code error:', error);
        res.status(500).json({ message: 'Failed to generate room code', error: error.message });
    }
});

// ============================================
// CUSTOM TEST APIS (20/40 Marks Tests)
// ============================================

// Create a new custom test (20 or 40 marks)
app.post('/api/professor/custom-tests', async (req, res) => {
    try {
        const { professorId, roomCode, testHeading, testType, sections } = req.body;
        
        if (!professorId || !roomCode || !testHeading || !testType || !sections) {
            return res.status(400).json({ 
                message: 'Missing required fields: professorId, roomCode, testHeading, testType, sections' 
            });
        }
        
        // Validate test type
        if (!['20marks', '40marks'].includes(testType)) {
            return res.status(400).json({ message: 'testType must be 20marks or 40marks' });
        }
        
        // Verify professor exists and room code matches
        const professor = await Professor.findOne({ _id: professorId, roomCode });
        if (!professor) {
            return res.status(404).json({ message: 'Professor or room code not found' });
        }
        
        // Calculate total marks from sections
        const totalMarks = sections.reduce((sum, section) => {
            return sum + (section.marksPerQuestion * section.questions.length);
        }, 0);
        
        // Create new custom test
        const newTest = new CustomTest({
            professorId,
            roomCode,
            testHeading,
            testType,
            sections,
            totalMarks,
            status: 'active'
        });
        
        await newTest.save();
        
        res.status(201).json({
            message: 'Custom test created successfully',
            test: {
                id: newTest._id,
                testHeading: newTest.testHeading,
                testType: newTest.testType,
                totalMarks: newTest.totalMarks,
                totalQuestions: sections.reduce((sum, s) => sum + s.questions.length, 0)
            }
        });
    } catch (error) {
        console.error('Create custom test error:', error);
        res.status(500).json({ message: 'Failed to create custom test', error: error.message });
    }
});

// Get all custom tests for a professor
app.get('/api/professor/custom-tests', async (req, res) => {
    try {
        const { professorId } = req.query;
        
        if (!professorId) {
            return res.status(400).json({ message: 'Professor ID is required' });
        }
        
        const tests = await CustomTest.find({ professorId, status: 'active' })
            .sort({ createdAt: -1 });
        
        res.status(200).json({
            totalTests: tests.length,
            tests: tests.map(t => ({
                id: t._id,
                testHeading: t.testHeading,
                testType: t.testType,
                totalMarks: t.totalMarks,
                totalQuestions: t.sections.reduce((sum, s) => sum + s.questions.length, 0),
                sections: t.sections.map(s => ({
                    sectionName: s.sectionName,
                    marksPerQuestion: s.marksPerQuestion,
                    questionCount: s.questions.length
                })),
                createdAt: t.createdAt
            }))
        });
    } catch (error) {
        console.error('Get custom tests error:', error);
        res.status(500).json({ message: 'Failed to fetch custom tests', error: error.message });
    }
});

// Get single custom test details
app.get('/api/professor/custom-tests/:testId', async (req, res) => {
    try {
        const { testId } = req.params;
        const { professorId } = req.query;
        
        const test = await CustomTest.findOne({ _id: testId, professorId });
        if (!test) {
            return res.status(404).json({ message: 'Test not found' });
        }
        
        res.status(200).json({ test });
    } catch (error) {
        console.error('Get custom test error:', error);
        res.status(500).json({ message: 'Failed to fetch test', error: error.message });
    }
});

// Delete/archive a custom test
app.delete('/api/professor/custom-tests/:testId', async (req, res) => {
    try {
        const { testId } = req.params;
        const { professorId } = req.body;
        
        const test = await CustomTest.findOneAndUpdate(
            { _id: testId, professorId },
            { status: 'archived' },
            { new: true }
        );
        
        if (!test) {
            return res.status(404).json({ message: 'Test not found' });
        }
        
        res.status(200).json({ message: 'Test archived successfully' });
    } catch (error) {
        console.error('Delete custom test error:', error);
        res.status(500).json({ message: 'Failed to archive test', error: error.message });
    }
});

// ============================================
// PROFESSOR MCQ TEST APIs
// ============================================

// Create a new MCQ test
app.post('/api/professor/mcq-tests', async (req, res) => {
    try {
        const { professorId, roomCode, testName, questions } = req.body;
        
        console.log('Creating MCQ Test:', { testName, roomCode, questionCount: questions ? questions.length : 0 });
        
        if (!professorId || !roomCode || !testName || !questions || !Array.isArray(questions)) {
            console.log('Missing fields:', { professorId: !!professorId, roomCode: !!roomCode, testName: !!testName, hasQuestions: !!questions, isArray: Array.isArray(questions) });
            return res.status(400).json({ message: 'Missing required fields' });
        }
        
        // Verify professor exists
        const professor = await Professor.findById(professorId);
        if (!professor) {
            return res.status(404).json({ message: 'Professor not found' });
        }
        
        // Validate questions
        for (let i = 0; i < questions.length; i++) {
            const q = questions[i];
            if (!q.question || !q.options || !q.correctAnswer) {
                return res.status(400).json({ message: `Question ${i + 1} is missing required fields` });
            }
        }
        
        // Create MCQ test
        const mcqTest = new MCQTest({
            professorId,
            roomCode,
            testName,
            questions,
            totalQuestions: questions.length
        });
        
        await mcqTest.save();
        
        res.status(201).json({
            message: 'MCQ test created successfully',
            test: {
                id: mcqTest._id,
                testName: mcqTest.testName,
                totalQuestions: mcqTest.totalQuestions,
                createdAt: mcqTest.createdAt
            }
        });
    } catch (error) {
        console.error('Create MCQ test error:', error);
        res.status(500).json({ message: 'Failed to create MCQ test', error: error.message });
    }
});

// Get all MCQ tests for a professor
app.get('/api/professor/mcq-tests', async (req, res) => {
    try {
        const { professorId } = req.query;
        
        if (!professorId) {
            return res.status(400).json({ message: 'Professor ID is required' });
        }
        
        const tests = await MCQTest.find({ professorId, status: 'active' })
            .sort({ createdAt: -1 });
        
        res.status(200).json({
            totalTests: tests.length,
            tests: tests.map(t => ({
                id: t._id,
                testName: t.testName,
                totalQuestions: t.totalQuestions,
                createdAt: t.createdAt
            }))
        });
    } catch (error) {
        console.error('Get MCQ tests error:', error);
        res.status(500).json({ message: 'Failed to fetch MCQ tests', error: error.message });
    }
});

// Get single MCQ test details
app.get('/api/professor/mcq-tests/:testId', async (req, res) => {
    try {
        const { testId } = req.params;
        const { professorId } = req.query;
        
        const test = await MCQTest.findOne({ _id: testId, professorId });
        if (!test) {
            return res.status(404).json({ message: 'MCQ test not found' });
        }
        
        res.status(200).json({
            test: {
                id: test._id,
                testName: test.testName,
                roomCode: test.roomCode,
                totalQuestions: test.totalQuestions,
                questions: test.questions,
                createdAt: test.createdAt
            }
        });
    } catch (error) {
        console.error('Get MCQ test details error:', error);
        res.status(500).json({ message: 'Failed to fetch MCQ test', error: error.message });
    }
});

// Delete/archive an MCQ test
app.delete('/api/professor/mcq-tests/:testId', async (req, res) => {
    try {
        const { testId } = req.params;
        const { professorId } = req.body;
        
        const test = await MCQTest.findOneAndUpdate(
            { _id: testId, professorId },
            { status: 'archived' },
            { new: true }
        );
        
        if (!test) {
            return res.status(404).json({ message: 'MCQ test not found' });
        }
        
        res.status(200).json({ message: 'MCQ test archived successfully' });
    } catch (error) {
        console.error('Delete MCQ test error:', error);
        res.status(500).json({ message: 'Failed to archive MCQ test', error: error.message });
    }
});

// Get all submissions for a specific MCQ test
app.get('/api/professor/mcq-submissions/:testId', async (req, res) => {
    try {
        const { testId } = req.params;
        const { professorId } = req.query;
        
        // Verify test belongs to professor
        const test = await MCQTest.findOne({ _id: testId, professorId });
        if (!test) {
            return res.status(404).json({ message: 'MCQ test not found or access denied' });
        }
        
        // Get all submissions for this test
        const submissions = await MCQSubmission.find({ testId })
            .populate('studentId', 'firstName lastName email')
            .sort({ submittedAt: -1 });
        
        const submissionsWithDetails = submissions.map(sub => ({
            id: sub._id,
            studentName: sub.studentId ? `${sub.studentId.firstName} ${sub.studentId.lastName}` : 'Unknown',
            studentEmail: sub.studentId ? sub.studentId.email : 'Unknown',
            submittedAt: sub.submittedAt,
            score: sub.score,
            totalQuestions: sub.totalQuestions,
            percentage: sub.percentage
        }));
        
        res.status(200).json({
            test: {
                id: test._id,
                testName: test.testName,
                totalQuestions: test.totalQuestions
            },
            submissions: submissionsWithDetails
        });
    } catch (error) {
        console.error('Get MCQ submissions error:', error);
        res.status(500).json({ message: 'Failed to fetch MCQ submissions', error: error.message });
    }
});

// Get single MCQ submission details with breakdown
app.get('/api/professor/mcq-submission/:submissionId', async (req, res) => {
    try {
        const { submissionId } = req.params;
        const { professorId } = req.query;
        
        const submission = await MCQSubmission.findById(submissionId)
            .populate('studentId', 'firstName lastName email')
            .populate('testId');
        
        if (!submission) {
            return res.status(404).json({ message: 'MCQ submission not found' });
        }
        
        // Verify professor owns this test
        if (submission.professorId.toString() !== professorId) {
            return res.status(403).json({ message: 'Access denied' });
        }
        
        // Build detailed breakdown
        const breakdown = submission.testId.questions.map((q, idx) => {
            const answer = submission.answers.find(a => a.questionIndex === idx);
            return {
                questionIndex: idx,
                question: q.question,
                options: q.options,
                correctAnswer: q.correctAnswer,
                explanation: q.explanation,
                studentAnswer: answer ? answer.selectedOption : null,
                isCorrect: answer ? answer.selectedOption === q.correctAnswer : false
            };
        });
        
        res.status(200).json({
            submission: {
                id: submission._id,
                studentName: submission.studentId ? `${submission.studentId.firstName} ${submission.studentId.lastName}` : 'Unknown',
                studentEmail: submission.studentId ? submission.studentId.email : 'Unknown',
                submittedAt: submission.submittedAt,
                score: submission.score,
                totalQuestions: submission.totalQuestions,
                percentage: submission.percentage,
                answers: submission.answers
            },
            test: {
                id: submission.testId._id,
                testName: submission.testId.testName
            },
            breakdown
        });
    } catch (error) {
        console.error('Get MCQ submission details error:', error);
        res.status(500).json({ message: 'Failed to fetch MCQ submission details', error: error.message });
    }
});

// Get all submissions for a specific test
app.get('/api/professor/custom-submissions/:testId', async (req, res) => {
    try {
        const { testId } = req.params;
        const { professorId } = req.query;
        
        // Verify test belongs to professor
        const test = await CustomTest.findOne({ _id: testId, professorId });
        if (!test) {
            return res.status(404).json({ message: 'Test not found or access denied' });
        }
        
        // Get all submissions for this test
        const submissions = await CustomTestSubmission.find({ testId })
            .populate('studentId', 'firstName lastName email')
            .sort({ submittedAt: -1 });
        
        // Get grading status for each submission
        const submissionsWithGrades = await Promise.all(
            submissions.map(async (sub) => {
                const graded = await GradedSubmission.findOne({ submissionId: sub._id });
                return {
                    id: sub._id,
                    studentName: sub.studentId ? `${sub.studentId.firstName} ${sub.studentId.lastName}` : 'Unknown',
                    studentEmail: sub.studentId ? sub.studentId.email : 'Unknown',
                    submittedAt: sub.submittedAt,
                    status: sub.status,
                    graded: !!graded,
                    gradedStatus: graded ? graded.status : null,
                    totalMarksAwarded: graded ? graded.totalMarksAwarded : null,
                    totalMaxMarks: graded ? graded.totalMaxMarks : null,
                    percentage: graded ? graded.percentage : null
                };
            })
        );
        
        res.status(200).json({
            test: {
                id: test._id,
                heading: test.testHeading,
                type: test.testType,
                totalMarks: test.totalMarks
            },
            submissions: submissionsWithGrades
        });
    } catch (error) {
        console.error('Get custom submissions error:', error);
        res.status(500).json({ message: 'Failed to fetch submissions', error: error.message });
    }
});

// Get single submission details with answers
app.get('/api/professor/submission/:submissionId', async (req, res) => {
    try {
        const { submissionId } = req.params;
        const { professorId } = req.query;
        
        const submission = await CustomTestSubmission.findById(submissionId)
            .populate('studentId', 'firstName lastName email')
            .populate('testId');
        
        if (!submission) {
            return res.status(404).json({ message: 'Submission not found' });
        }
        
        // Verify professor owns this test
        if (submission.professorId.toString() !== professorId) {
            return res.status(403).json({ message: 'Access denied' });
        }
        
        // Get existing grades if any
        const graded = await GradedSubmission.findOne({ submissionId });
        
        res.status(200).json({
            submission: {
                id: submission._id,
                studentName: submission.studentId ? `${submission.studentId.firstName} ${submission.studentId.lastName}` : 'Unknown',
                studentEmail: submission.studentId ? submission.studentId.email : 'Unknown',
                submittedAt: submission.submittedAt,
                status: submission.status,
                answers: submission.answers,
                test: submission.testId
            },
            grades: graded ? {
                questionGrades: graded.questionGrades,
                totalMarksAwarded: graded.totalMarksAwarded,
                totalMaxMarks: graded.totalMaxMarks,
                percentage: graded.percentage,
                status: graded.status
            } : null
        });
    } catch (error) {
        console.error('Get submission details error:', error);
        res.status(500).json({ message: 'Failed to fetch submission', error: error.message });
    }
});

// Save grades for a submission (without publishing)
app.post('/api/professor/grade-submission', async (req, res) => {
    try {
        const { submissionId, professorId, questionGrades, totalMarksAwarded, totalMaxMarks, percentage } = req.body;
        
        if (!submissionId || !professorId || !questionGrades || !Array.isArray(questionGrades)) {
            return res.status(400).json({ message: 'Missing required fields' });
        }
        
        // Verify submission exists and belongs to professor
        const submission = await CustomTestSubmission.findById(submissionId);
        if (!submission) {
            return res.status(404).json({ message: 'Submission not found' });
        }
        
        if (submission.professorId.toString() !== professorId) {
            return res.status(403).json({ message: 'Access denied' });
        }
        
        // Update or create graded submission
        const gradedSubmission = await GradedSubmission.findOneAndUpdate(
            { submissionId },
            {
                submissionId,
                testId: submission.testId,
                studentId: submission.studentId,
                professorId: submission.professorId,
                questionGrades,
                totalMarksAwarded,
                totalMaxMarks,
                percentage,
                status: 'saved',
                savedAt: new Date()
            },
            { upsert: true, new: true }
        );
        
        // Update submission status
        submission.status = 'graded';
        submission.gradedAt = new Date();
        await submission.save();
        
        res.status(200).json({
            message: 'Grades saved successfully',
            gradedSubmission: {
                id: gradedSubmission._id,
                totalMarksAwarded: gradedSubmission.totalMarksAwarded,
                percentage: gradedSubmission.percentage,
                status: gradedSubmission.status
            }
        });
    } catch (error) {
        console.error('Grade submission error:', error);
        res.status(500).json({ message: 'Failed to save grades', error: error.message });
    }
});

// Publish grades (make visible to student)
app.put('/api/professor/publish-submission', async (req, res) => {
    try {
        const { submissionId, professorId } = req.body;
        
        // Verify submission and graded submission exist
        const submission = await CustomTestSubmission.findById(submissionId);
        if (!submission) {
            return res.status(404).json({ message: 'Submission not found' });
        }
        
        if (submission.professorId.toString() !== professorId) {
            return res.status(403).json({ message: 'Access denied' });
        }
        
        const gradedSubmission = await GradedSubmission.findOne({ submissionId });
        if (!gradedSubmission) {
            return res.status(400).json({ message: 'Submission must be graded before publishing' });
        }
        
        // Update graded submission status
        gradedSubmission.status = 'published';
        gradedSubmission.publishedAt = new Date();
        await gradedSubmission.save();
        
        // Update submission status
        submission.status = 'published';
        submission.publishedAt = new Date();
        await submission.save();
        
        res.status(200).json({
            message: 'Grades published successfully',
            publishedAt: gradedSubmission.publishedAt
        });
    } catch (error) {
        console.error('Publish submission error:', error);
        res.status(500).json({ message: 'Failed to publish grades', error: error.message });
    }
});

// ============================================
// STUDENT CUSTOM TEST APIs
// ============================================

// Get all tests for a room code (MCQ + Custom tests)
app.get('/api/tests/:roomCode', async (req, res) => {
    try {
        const { roomCode } = req.params;
        const { studentId } = req.query;
        
        if (!roomCode || roomCode.length !== 6) {
            return res.status(400).json({ message: 'Invalid room code format. Must be 6 characters.' });
        }
        
        // Find professor by room code
        const professor = await Professor.findOne({ roomCode });
        if (!professor) {
            return res.status(404).json({ message: 'Invalid room code. Professor not found.' });
        }
        
        // Get MCQ tests with student submission status
        const mcqTests = await MCQTest.find({ roomCode, status: 'active' });
        
        // Get custom tests
        const customTests = await CustomTest.find({ roomCode, status: 'active' });
        
        // Get student's submission status for MCQ tests
        let mcqTestsWithStatus = mcqTests.map(t => ({
            id: t._id,
            type: 'mcq',
            testHeading: t.testName,
            totalQuestions: t.totalQuestions,
            totalMarks: t.totalQuestions, // 1 mark per question
            createdAt: t.createdAt,
            status: 'not_started'
        }));
        
        // Get student's submission status for custom tests
        let customTestsWithStatus = customTests.map(t => ({
            id: t._id,
            type: 'custom',
            testHeading: t.testHeading,
            testType: t.testType,
            totalMarks: t.totalMarks,
            totalQuestions: t.sections.reduce((sum, s) => sum + s.questions.length, 0),
            sections: t.sections,
            createdAt: t.createdAt,
            status: 'not_started'
        }));
        
        if (studentId) {
            // Check MCQ test submissions
            mcqTestsWithStatus = await Promise.all(
                mcqTests.map(async (t) => {
                    const submission = await MCQSubmission.findOne({
                        testId: t._id,
                        studentId
                    });
                    
                    return {
                        id: t._id,
                        type: 'mcq',
                        testHeading: t.testName,
                        totalQuestions: t.totalQuestions,
                        totalMarks: t.totalQuestions,
                        createdAt: t.createdAt,
                        status: submission ? 'completed' : 'not_started',
                        submissionId: submission ? submission._id : null,
                        score: submission ? submission.score : null
                    };
                })
            );
            
            // Check custom test submissions
            customTestsWithStatus = await Promise.all(
                customTests.map(async (t) => {
                    const submission = await CustomTestSubmission.findOne({ 
                        testId: t._id, 
                        studentId 
                    });
                    
                    return {
                        id: t._id,
                        type: 'custom',
                        testHeading: t.testHeading,
                        testType: t.testType,
                        totalMarks: t.totalMarks,
                        totalQuestions: t.sections.reduce((sum, s) => sum + s.questions.length, 0),
                        sections: t.sections,
                        createdAt: t.createdAt,
                        status: submission ? submission.status : 'not_started',
                        submissionId: submission ? submission._id : null
                    };
                })
            );
        }
        
        res.status(200).json({
            roomCode,
            professorName: `${professor.firstName} ${professor.lastName}`,
            professorId: professor._id,
            tests: [
                // MCQ Tests
                ...mcqTestsWithStatus,
                // Custom tests
                ...customTestsWithStatus
            ]
        });
    } catch (error) {
        console.error('Get tests error:', error);
        res.status(500).json({ message: 'Failed to fetch tests', error: error.message });
    }
});

// Get single custom test details (for student)
app.get('/api/custom-test/:testId', async (req, res) => {
    try {
        const { testId } = req.params;
        
        const test = await CustomTest.findById(testId);
        if (!test || test.status !== 'active') {
            return res.status(404).json({ message: 'Test not found or inactive' });
        }
        
        // Get professor info
        const professor = await Professor.findById(test.professorId);
        
        res.status(200).json({
            test: {
                id: test._id,
                testHeading: test.testHeading,
                testType: test.testType,
                totalMarks: test.totalMarks,
                sections: test.sections,
                professorName: professor ? `${professor.firstName} ${professor.lastName}` : 'Unknown'
            }
        });
    } catch (error) {
        console.error('Get custom test error:', error);
        res.status(500).json({ message: 'Failed to fetch test', error: error.message });
    }
});

// Submit custom test answers
app.post('/api/custom-test/submit', async (req, res) => {
    try {
        const { testId, studentId, roomCode, answers } = req.body;
        
        console.log('Custom test submit received:', { testId, studentId, roomCode, answersCount: answers ? answers.length : 0 });
        
        if (!testId || !studentId || !roomCode || !answers || !Array.isArray(answers)) {
            console.log('Missing fields:', { testId: !!testId, studentId: !!studentId, roomCode: !!roomCode, hasAnswers: !!answers, isArray: Array.isArray(answers) });
            return res.status(400).json({ message: 'Missing required fields' });
        }
        
        // Verify test exists
        const test = await CustomTest.findById(testId);
        if (!test) {
            return res.status(404).json({ message: 'Test not found' });
        }
        
        // Check if already submitted
        const existingSubmission = await CustomTestSubmission.findOne({ testId, studentId });
        if (existingSubmission) {
            return res.status(400).json({ message: 'You have already submitted this test' });
        }
        
        // Create submission
        const submission = new CustomTestSubmission({
            testId,
            studentId,
            professorId: test.professorId,
            roomCode,
            answers,
            status: 'submitted'
        });
        
        await submission.save();
        
        res.status(201).json({
            message: 'Test submitted successfully',
            submissionId: submission._id,
            submittedAt: submission.submittedAt
        });
    } catch (error) {
        console.error('Submit custom test error:', error);
        res.status(500).json({ message: 'Failed to submit test', error: error.message });
    }
});

// Get student's custom test submissions
app.get('/api/custom-test/my-submissions', async (req, res) => {
    try {
        const { studentId } = req.query;
        
        if (!studentId) {
            return res.status(400).json({ message: 'Student ID is required' });
        }
        
        const submissions = await CustomTestSubmission.find({ studentId })
            .populate('testId', 'testHeading testType totalMarks sections')
            .populate('professorId', 'firstName lastName')
            .sort({ submittedAt: -1 });
        
        // Get grades for published submissions
        const submissionsWithGrades = await Promise.all(
            submissions.map(async (sub) => {
                const graded = await GradedSubmission.findOne({ 
                    submissionId: sub._id,
                    status: 'published'
                });
                
                return {
                    submissionId: sub._id,
                    test: sub.testId,
                    professorName: sub.professorId ? `${sub.professorId.firstName} ${sub.professorId.lastName}` : 'Unknown',
                    submittedAt: sub.submittedAt,
                    status: sub.status,
                    isPublished: !!graded,
                    result: graded ? {
                        totalMarksAwarded: graded.totalMarksAwarded,
                        totalMaxMarks: graded.totalMaxMarks,
                        percentage: graded.percentage,
                        questionGrades: graded.questionGrades
                    } : null
                };
            })
        );
        
        res.status(200).json({ submissions: submissionsWithGrades });
    } catch (error) {
        console.error('Get my submissions error:', error);
        res.status(500).json({ message: 'Failed to fetch submissions', error: error.message });
    }
});

// Get published result for a submission
app.get('/api/custom-test/result/:submissionId', async (req, res) => {
    try {
        const { submissionId } = req.params;
        const { studentId } = req.query;
        
        const submission = await CustomTestSubmission.findById(submissionId)
            .populate('testId')
            .populate('professorId', 'firstName lastName');
        
        if (!submission) {
            return res.status(404).json({ message: 'Submission not found' });
        }
        
        // Verify student owns this submission
        if (submission.studentId.toString() !== studentId) {
            return res.status(403).json({ message: 'Access denied' });
        }
        
        // Get published grades
        const graded = await GradedSubmission.findOne({ 
            submissionId,
            status: 'published'
        });
        
        if (!graded) {
            return res.status(404).json({ message: 'Results not yet published' });
        }
        
        // Build detailed result with questions and answers
        const result = {
            test: {
                heading: submission.testId.testHeading,
                type: submission.testId.testType,
                totalMarks: submission.testId.totalMarks,
                professorName: `${submission.professorId.firstName} ${submission.professorId.lastName}`
            },
            submittedAt: submission.submittedAt,
            totalMarksAwarded: graded.totalMarksAwarded,
            totalMaxMarks: graded.totalMaxMarks,
            percentage: graded.percentage,
            sections: submission.testId.sections.map((section, sectionIdx) => ({
                sectionName: section.sectionName,
                marksPerQuestion: section.marksPerQuestion,
                questions: section.questions.map((q, qIdx) => {
                    const answer = submission.answers.find(
                        a => a.sectionIndex === sectionIdx && a.questionIndex === qIdx
                    );
                    const grade = graded.questionGrades.find(
                        g => g.sectionIndex === sectionIdx && g.questionIndex === qIdx
                    );
                    
                    return {
                        questionNumber: q.questionNumber,
                        questionText: q.questionText,
                        studentAnswer: answer ? answer.answerText : 'Not answered',
                        marksAwarded: grade ? grade.marksAwarded : 0,
                        maxMarks: grade ? grade.maxMarks : section.marksPerQuestion,
                        feedback: grade ? grade.feedback : ''
                    };
                })
            }))
        };
        
        res.status(200).json({ result });
    } catch (error) {
        console.error('Get result error:', error);
        res.status(500).json({ message: 'Failed to fetch result', error: error.message });
    }
});

// ============================================
// STUDENT MCQ TEST APIs
// ============================================

// Get single MCQ test details (for student)
app.get('/api/mcq-test/:testId', async (req, res) => {
    try {
        const { testId } = req.params;
        
        console.log('Fetching MCQ test:', testId);
        
        const test = await MCQTest.findById(testId);
        console.log('Found test:', test ? { id: test._id, name: test.testName, questionsCount: test.questions ? test.questions.length : 0 } : 'null');
        
        if (!test || test.status !== 'active') {
            return res.status(404).json({ message: 'MCQ test not found or inactive' });
        }
        
        // Get professor info
        const professor = await Professor.findById(test.professorId);
        
        // Validate questions exist
        if (!test.questions || !Array.isArray(test.questions) || test.questions.length === 0) {
            console.error('Test has no questions:', testId);
            return res.status(400).json({ message: 'This test has no questions' });
        }
        
        res.status(200).json({
            test: {
                id: test._id,
                testName: test.testName,
                totalQuestions: test.totalQuestions,
                questions: test.questions.map((q, idx) => ({
                    questionIndex: idx,
                    question: q.question,
                    options: q.options
                    // Note: correctAnswer and explanation are NOT sent to prevent cheating
                })),
                professorName: professor ? `${professor.firstName} ${professor.lastName}` : 'Unknown'
            }
        });
    } catch (error) {
        console.error('Get MCQ test error:', error);
        res.status(500).json({ message: 'Failed to fetch MCQ test', error: error.message });
    }
});

// Submit MCQ test answers with auto-grading
app.post('/api/mcq-test/submit', async (req, res) => {
    try {
        const { testId, studentId, roomCode, answers } = req.body;
        
        console.log('MCQ Submit received:', { testId, studentId, roomCode, answersCount: answers ? answers.length : 0 });
        
        if (!testId || !studentId || !roomCode || !answers || !Array.isArray(answers)) {
            console.log('Missing fields:', { testId: !!testId, studentId: !!studentId, roomCode: !!roomCode, hasAnswers: !!answers, isArray: Array.isArray(answers) });
            return res.status(400).json({ message: 'Missing required fields' });
        }
        
        // Verify test exists
        const test = await MCQTest.findById(testId);
        if (!test || test.status !== 'active') {
            return res.status(404).json({ message: 'MCQ test not found or inactive' });
        }
        
        // Check if already submitted
        const existingSubmission = await MCQSubmission.findOne({ testId, studentId });
        if (existingSubmission) {
            return res.status(400).json({ message: 'You have already submitted this test' });
        }
        
        // Auto-grade the submission
        let score = 0;
        const gradedAnswers = answers.map(ans => {
            const question = test.questions[ans.questionIndex];
            const isCorrect = question && ans.selectedOption === question.correctAnswer;
            if (isCorrect) score++;
            return {
                questionIndex: ans.questionIndex,
                selectedOption: ans.selectedOption
            };
        });
        
        const percentage = (score / test.totalQuestions) * 100;
        
        // Create submission
        const submission = new MCQSubmission({
            testId,
            studentId,
            professorId: test.professorId,
            roomCode,
            answers: gradedAnswers,
            score,
            totalQuestions: test.totalQuestions,
            percentage
        });
        
        await submission.save();
        
        // Build result breakdown
        const breakdown = test.questions.map((q, idx) => {
            const answer = gradedAnswers.find(a => a.questionIndex === idx);
            return {
                questionIndex: idx,
                question: q.question,
                options: q.options,
                correctAnswer: q.correctAnswer,
                explanation: q.explanation,
                studentAnswer: answer ? answer.selectedOption : null,
                isCorrect: answer ? answer.selectedOption === q.correctAnswer : false
            };
        });
        
        res.status(201).json({
            message: 'MCQ test submitted successfully',
            submissionId: submission._id,
            score,
            totalQuestions: test.totalQuestions,
            percentage,
            submittedAt: submission.submittedAt,
            breakdown
        });
    } catch (error) {
        console.error('Submit MCQ test error:', error);
        res.status(500).json({ message: 'Failed to submit MCQ test', error: error.message });
    }
});

// Get MCQ test result with breakdown (for student)
app.get('/api/mcq-test/result/:submissionId', async (req, res) => {
    try {
        const { submissionId } = req.params;
        const { studentId } = req.query;
        
        const submission = await MCQSubmission.findById(submissionId)
            .populate('testId')
            .populate('professorId', 'firstName lastName');
        
        if (!submission) {
            return res.status(404).json({ message: 'MCQ submission not found' });
        }
        
        // Verify student owns this submission
        if (submission.studentId.toString() !== studentId) {
            return res.status(403).json({ message: 'Access denied' });
        }
        
        // Build detailed breakdown
        const breakdown = submission.testId.questions.map((q, idx) => {
            const answer = submission.answers.find(a => a.questionIndex === idx);
            return {
                questionIndex: idx,
                question: q.question,
                options: q.options,
                correctAnswer: q.correctAnswer,
                explanation: q.explanation,
                studentAnswer: answer ? answer.selectedOption : null,
                isCorrect: answer ? answer.selectedOption === q.correctAnswer : false
            };
        });
        
        res.status(200).json({
            submission: {
                id: submission._id,
                submittedAt: submission.submittedAt,
                score: submission.score,
                totalQuestions: submission.totalQuestions,
                percentage: submission.percentage
            },
            test: {
                id: submission.testId._id,
                testName: submission.testId.testName
            },
            professorName: submission.professorId ? `${submission.professorId.firstName} ${submission.professorId.lastName}` : 'Unknown',
            breakdown
        });
    } catch (error) {
        console.error('Get MCQ result error:', error);
        res.status(500).json({ message: 'Failed to fetch MCQ result', error: error.message });
    }
});

// Debug page - view in browser at http://localhost:3005/debug
app.get('/debug', async (req, res) => {
    try {
        const allProgress = await UserProgress.find({});
        const users = await User.find({});
        
        let html = `
        <!DOCTYPE html>
        <html>
        <head><title>Debug Database</title></head>
        <body style="font-family: Arial; padding: 20px;">
            <h1>Database Debug</h1>
            <h2>Users (${users.length} found)</h2>
            <table border="1" cellpadding="5">
                <tr><th>Email</th><th>ID</th><th>ID Type</th></tr>
                ${users.map(u => `<tr><td>${u.email}</td><td>${u._id.toString()}</td><td>${typeof u._id.toString()}</td></tr>`).join('')}
            </table>
            
            <h2>UserProgress (${allProgress.length} records)</h2>
            <table border="1" cellpadding="5">
                <tr><th>UserId</th><th>Language</th><th>Completed Steps</th><th>Current Step</th></tr>
                ${allProgress.map(p => `<tr><td>${p.userId} (${typeof p.userId})</td><td>${p.language}</td><td>${JSON.stringify(p.completedSteps)}</td><td>${p.currentStep}</td></tr>`).join('')}
            </table>
        </body>
        </html>`;
        
        res.send(html);
    } catch (error) {
        res.status(500).send(`Error: ${error.message}`);
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Debug page available at: http://localhost:${PORT}/debug`);
    console.log('Room code generation: ENABLED');
    console.log('Professor schema includes roomCode: YES');
});
