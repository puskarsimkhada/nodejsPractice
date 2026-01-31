const sumHandler = (req, res) => {

    const calData = [];
    let sum;
        req.on('data', (chunk) => {
            console.log("CHUNK : ", chunk);
            calData.push(chunk);
            console.log("CALDATA : ", calData.toString());
        });

        req.on('end', () => {
            const parsedData = Buffer.concat(calData).toString();
            const params = new URLSearchParams(parsedData);
            const numObj = Object.fromEntries(params);
            console.log("NUMOBJ : ",numObj);
             sum = (Number(numObj.num1) + Number(numObj.num2));
            console.log("SUM : ",sum);
       

            return res.end();
        })

         res.write(`<h1>Calculation Result</h1>
                <p> Sum : ${sum} </p>`);
}

module.exports = sumHandler;