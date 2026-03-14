import type { Request, Response } from "express";

const getAllTodos = ( req: Request, res: Response) => {
    return res.status(200).send("All todos fetched successfully");
}

const createTodo = ( req: Request, res: Response) => {
    return res.status(200).send("Todo created successfully");
}

export { getAllTodos, createTodo }
