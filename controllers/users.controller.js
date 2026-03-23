import pool from "../config/databases.config.js";

export const getAllUsers = async (req, res) => {
    try {
        const users = await pool.query("SELECT * FROM users;");

        res.json({
            success: true,
            data: users.rows,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const postUsers = async (req, res) => {
    const { name, phone, email } = req.body;
    const { rows: data } = await pool.query(`INSERT INTO users (name, phone,email ) VALUES ($1,$2,$3) `,
        [name, phone, email],
    );

    res.json({
        success: true,
        data,
    })
}

export const updateUsers = async (req, res) => {
    const { id } = req.params;
    const { name, phone, email } = req.body;

    await pool.query(
        `UPDATE users SET name= $1, phone= $2, email= $3 WHERE id =$4`,
        [name, phone, email, id]
    );

    res.status(204).send();
};

export const dateleUser = async (req, res) => {
    const { id } = req.params;

    await pool.query(`DELETE FROM users WHERE id = $1`, [id]);

    res.status(204).send();

}