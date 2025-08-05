import { NextFunction, Request, Response } from "express";
import { ObjectSchema } from "joi";

const studentValidation = (schema: ObjectSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const { error } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({
        status: false,
        message: "Invalide input data",
      });
    }
    next();
  };
};
export default studentValidation;
