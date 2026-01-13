// import * as bcrypt from 'bcrypt';

// async function hashPassword(password: string): Promise<string> {
//   const saltRounds = 10; 
//   const hashed = await bcrypt.hash(password, saltRounds);
//   return hashed;
// }


// const plainPassword  = 'mypassword123';
// const hashedPassword = await hashPassword(plainPassword);
// console.log(hashedPassword); 



// async function comparePassword(plain: string, hashed: string): Promise<boolean> {
//   return await bcrypt.compare(plain, hashed);
// }