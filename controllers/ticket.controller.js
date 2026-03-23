import pool from "../config/databases.config.js";

export const getAllTickets = async (req, res) => {
  const data = await pool.query("SELECT * FROM tickets");
  res.json(data.rows);
};

export const getOneTicket = async (req, res) => {
  const { id } = req.params;
  const data = await pool.query("SELECT * FROM tickets WHERE id=$1", [id]);
  res.json(data.rows[0]);
};


export const postTicket = async (req, res) => {
  const { user_id, tariff_id } = req.body;

  await pool.query(
    "INSERT INTO tickets(user_id, tariff_id) VALUES($1, $2)",
    [user_id, tariff_id]
  );

  res.json({ message: "Ticket created" });
};


export const deleteTicket = async (req, res) => {
  const { id } = req.params;

  await pool.query("DELETE FROM tickets WHERE id=$1", [id]);

  res.json({ message: "Ticket deleted" });
};  