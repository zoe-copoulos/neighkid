const pool = require('./modules/pool');

const allHorses = ()=>{
    const queryText = `SELECT * FROM "horse";`;
    pool.query(queryText).then ( (results)=>{
        return results.rows;
    }).catch( (err)=>{
        console.log(err);
        return false;
    })
}

module.exports = allHorses;

//added this while watching the video with dev but am unsure of its use or need to exist 