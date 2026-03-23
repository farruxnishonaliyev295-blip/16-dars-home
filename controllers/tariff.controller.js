import pool from "../config/databases.config.js";

export const getAllTariffs = async (req, res) => {
  const data = await pool.query("SELECT * FROM tariffs");
  res.json(data.rows);
};

export const getOneTariff = async (req, res) => {
  const { id } = req.params;
  const data = await pool.query("SELECT * FROM tariffs WHERE id = $1", [id]);
  res.json(data.rows[0]);
};

export const postTariff = async (req, res) => {
  const { price, position, concert_id } = req.body;

  await pool.query(
    "INSERT INTO tariffs(price, position, concert_id) VALUES($1, $2, $3)",
    [price, position, concert_id]
  );

  res.json({ message: "Tariff created" });
};


export const updateTariff = async (req, res) => {
  const { id } = req.params;
  const { price, position, concert_id } = req.body;

  await pool.query(
    "UPDATE tariffs SET price=$1, position=$2, concert_id=$3 WHERE id=$4",
    [price, position, concert_id, id]
  );

  res.json({ message: "Tariff updated" });
};


export const deleteTariff = async (req, res) => {
  const { id } = req.params;

  await pool.query("DELETE FROM tariffs WHERE id=$1", [id]);

  res.json({ message: "Tariff deleted" });
};