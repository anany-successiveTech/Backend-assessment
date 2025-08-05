import { Response, Request } from "express";
import jwt from "jsonwebtoken";
import Student from "../models/student";
import dotenv from "dotenv";
import { IStudent } from "../interfaces/student";
import { faker } from "@faker-js/faker";

dotenv.config();

const createRandomUser = () => {
  return {
    userId: faker.string.uuid(),
    username: faker.internet.username(),
    email: faker.internet.email(),
    avatar: faker.image.avatar(),
    password: faker.internet.password(),
    birthdate: faker.date.birthdate(),
    registeredAt: faker.date.past(),
  };
};

const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY as string;

export const registerStudent = async (req: Request, res: Response) => {
  // console.log(`setp-1`);

  try {
    const { name, age, grade, email }: IStudent = req.body;
    // console.log(`setp-2`);
    // console.log(name, age, grade, email);

    const existingStudent = await Student.findOne({ email });
    // console.log(`this is db error ${existingStudent}`);

    // console.log(`setp-3`);
    if (existingStudent) {
      return res.status(404).json({
        message: "Student already exist, please try login",
      });
    }

    console.log(`setp-4`);
    const studentData = await Student.create({
      name: name,
      age: age,
      grade: grade,
      email: email,
      createdAt: new Date().toLocaleDateString(),
    });

    const fakeUsers = faker.helpers.multiple(createRandomUser, {
      count: 50,
    });

    return res.status(201).json({
      status: true,
      message: "student Created successfully",
      data: studentData,
      fakeUserData: fakeUsers,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

export const studentSignin = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;
    const isStudentExist = await Student.findOne({ email });
    if (!isStudentExist) {
      return res.status(404).json({
        message: "Student not Found",
      });
    }
    const token = jwt.sign(
      { email: email, id: isStudentExist._id },
      JWT_SECRET_KEY
    );
    return res.status(200).json({
      status: true,
      authtoken: token,
      message: "Student login successfull",
      data: isStudentExist,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

export const filterStudent = async (req: Request, res: Response) => {
  try {
    const { minAge, maxAge } = req.query;
    const min = parseInt(minAge as string) || 0;
    const max = parseInt(maxAge as string) || 100;

    const student = await Student.find({
      age: { $gte: min, $lte: max },
    });

    // console.log(student, "->>>>>>>>>->>>>>>");
    
    return res.status(200).json({
      status: true,
      message: `Student age between ${min} and ${max}`,
      data: student,
    });
  } catch (error) {
    return res.status(505).json({
      status: false,
      message: "Internal server error!",
    });
  }
};

export const deleteStudent = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;
    const foundStudent = await Student.findOneAndDelete({ email });
    if (!foundStudent) {
      return res.status(404).json({
        message: "Student not found",
      });
    }
    return res.status(200).json({
      status: true,
      message: "",
    });
  } catch (error) {
    return res.status(505).json({
      message: "Internal server error!",
    });
  }
};

export const UpdateStudent = async (req: Request, res: Response) => {
  try {
    const { email, newName, newAge, newGrade } = req.body;
    const updatedStudent = await Student.findOneAndUpdate(
      { email: email },
      {
        name: newName,
        age: newAge,
        grade: newGrade,
      },
      { new: true }
    );
    if (!updatedStudent) {
      return res.status(404).json({
        status: false,
        message: `Student not found with email ${email}`,
      });
    }
    return res.status(200).json({
      status: true,
      message: "Student data updated successfully",
      updatedData: updatedStudent,
    });
  } catch (error) {
    return res.status(505).json({
      message: "Internal server error!",
    });
  }
};
