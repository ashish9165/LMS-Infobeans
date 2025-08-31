// import mongoose from 'mongoose'
// import bcrypt from 'bcryptjs'
// import User from './models/User.js'
// import dotenv from 'dotenv'

// dotenv.config()

// const setupDatabase = async () => {
//   try {
//     // Connect to MongoDB
//     await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/lms-database')
//     console.log('Connected to MongoDB')

//     // Check if admin user exists
//     const adminExists = await User.findOne({ email: 'admin@lms.com' })
    
//     if (!adminExists) {
//       // Create default admin user
//       const hashedPassword = await bcrypt.hash('admin123', 10)
      
//       await User.create({
//         name: 'Admin User',
//         email: 'admin@lms.com',
//         password: hashedPassword,
//         role: 'educator',
//         isEducator: true
//       })
      
//       console.log('Default admin user created:')
//       console.log('Email: admin@lms.com')
//       console.log('Password: admin123')
//     } else {
//       console.log('Admin user already exists')
//     }

//     // Check if demo student exists
//     const studentExists = await User.findOne({ email: 'student@lms.com' })
    
//     if (!studentExists) {
//       // Create default student user
//       const hashedPassword = await bcrypt.hash('student123', 10)
      
//       await User.create({
//         name: 'Demo Student',
//         email: 'student@lms.com',
//         password: hashedPassword,
//         role: 'student',
//         isEducator: false
//       })
      
//       console.log('Default student user created:')
//       console.log('Email: student@lms.com')
//       console.log('Password: student123')
//     } else {
//       console.log('Student user already exists')
//     }

//     console.log('Database setup completed successfully!')
//     process.exit(0)
//   } catch (error) {
//     console.error('Setup error:', error)
//     process.exit(1)
//   }
// }

// setupDatabase()
