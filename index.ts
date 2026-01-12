// import * as bcrypt from 'bcrypt';

// async function hashPassword(password: string): Promise<string> {
//   const saltRounds = 10; // מספר סבבים להצפנה, 10 זה טוב להתחלה
//   const hashed = await bcrypt.hash(password, saltRounds);
//   return hashed;
// }

// // שימוש
// const plainPassword = 'mypassword123';
// const hashedPassword = await hashPassword(plainPassword);
// console.log(hashedPassword); // תראה מחרוזת מוצפנת

/////////////////////////////

// async function comparePassword(plain: string, hashed: string): Promise<boolean> {
//   return await bcrypt.compare(plain, hashed);
// }

// // שימוש
// const isMatch = await comparePassword('mypassword123', hashedPassword);
// console.log(isMatch); // true אם הסיסמה נכונה
