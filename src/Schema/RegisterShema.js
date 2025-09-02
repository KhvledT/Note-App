import * as Zod from "zod"
export const RegisterSchema = Zod
  .object({
    name: Zod.string()
        .nonempty("Name is required")
        .min(3, "Name must be at least 3 characters long")
        .max(50, "Name must be at most 50 characters long"),
    email: Zod.string()
        .nonempty("Email is required")
        .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, "Invalid email address"),
    password: Zod.string()
        .nonempty("Password is required")
        .min(8, "Password must be at least 8 characters long")
        .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character"),
    age: Zod.coerce.number()
        .min(18, "Age must be at least 18 years old")
        .max(100, "Age must be at most 100 years old"),
      
    phone: Zod.string()
        .nonempty("Phone is required")
        .regex(/^01[0-2|5]\d{8}$/, "Invalid phone number")
        .min(11, "Phone number must be at least 11 digits")
        .max(11, "Phone number must be at most 11 digits"),
  })
  .required()