const getExample = (req, res) => {
    res.json({
        message: 'This is an example endpoint',
        data: [1, 2, 3],
    });
};

const postExample = (req, res) => {
    const { name } = req.body;
    res.json({
        message: `Received name: ${name}`,
    });
};

module.exports = {
    getExample,
    postExample,
};
