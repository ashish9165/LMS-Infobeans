// import fs from 'fs';
// import readline from 'readline';

// const rl = readline.createInterface({
//   input: process.stdin,
//   output: process.stdout
// });

// console.log('Please provide your Cloudinary and Email credentials:');

// rl.question('Cloudinary Cloud Name: ', (cloudName) => {
//   rl.question('Cloudinary API Key: ', (apiKey) => {
//     rl.question('Cloudinary API Secret: ', (apiSecret) => {
//       rl.question('Gmail Email Address: ', (emailUser) => {
//         rl.question('Gmail App Password: ', (emailPassword) => {
//           const envContent = `MONGODB_URI=mongodb+srv://singhsinghashish34:mZ6lBtFjltOlLfM9@cluster0.srfhbix.mongodb.net

// PORT=5000
// FRONTEND_URL=http://localhost:5173

// JWT_SECRET=replace_with_a_long_random_secret

// # Cloudinary Configuration
// CLOUDINARY_CLOUD_NAME=${cloudName}
// CLOUDINARY_API_KEY=${apiKey}
// CLOUDINARY_API_SECRET=${apiSecret}

// # Email Configuration (Gmail)
// EMAIL_USER=${emailUser}
// EMAIL_PASSWORD=${emailPassword}
// `;

//           fs.writeFileSync('.env', envContent);
//           console.log('✅ .env file updated successfully!');
//           console.log('Now restart your backend server to apply the changes.');
//           rl.close();
//     });
//   });
// });
