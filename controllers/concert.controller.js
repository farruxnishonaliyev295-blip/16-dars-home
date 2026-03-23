import pool from "../config/databases.config.js"

export const getAllConcert = async (req, res) => {
    try {
        const concerts = await pool.query(`SELECT * FROM concerts`);

        res.json({
            success: true,
            data: concerts.rows
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            messege: error.messege
        })
    }
};

export const postAllConcert = async (req,res) =>{

    const { name, data, size, location} = req.body;
    
    const concert = await pool.query(`INSERT INTO concerts(name, data, size, location) VALUES ($1,$2,$3,$4)`,
        [name, data, size, location]
    );

    res.status(200).json({
        success:true,
        data:concert.rows,
    });
};


export const getOneConcert =async (req,res) =>{
    const {id } = req.params;
    const concert = await pool.query(`SELECT * FROM concerts WHERE id = $1`,
        [id]
    )
        res.json({
        success:true,
        data:concert.rows,
    });
};

export const updateConcert = async (req,res) =>{
    const {name, data, size, location} = req.body;
    const {id} = req.params;

    const updateConcert = await pool.query(`UPDATE concerts SET name= $1, data= $2, size= $3, location= $4 WHERE id=$5`,
        [name, data, size, location, id]
    );

    res.status(204).send();
};

export const delateConcert = async (req,res) =>{
    const {id} = req.params;

    await pool.query(`DELETE FROM concerts WHERE id =$1`,
        [id]
    );

    res.status(204).send();
}