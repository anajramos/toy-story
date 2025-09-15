import express from "express";
import { 
    getAllPersonagens,
    getpersonagemById
} from "../controllers/personagensController.js";

const router = express.Router();

router.get("/", getAllPersonagens);           // GET /personagens
router.get("/:id", getpersonagemById);        // GET /personagens/:id

/*
router.post("/", createPersonagem);           // POST /personagens
router.put("/:id", updatePersonagem);         // PUT /personagens/:id
router.delete("/:id", deletePersonagem);      // DELETE /personagens/:id

*/

export default router;

