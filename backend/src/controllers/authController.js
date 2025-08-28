class AuthController {
    register = async (req, res) => {
        try {
            const { email, password, name, phoneNumber } = req.body;
        } catch (error) {
            res.status(500).json({ error: "Internal server error" });
        }
    }
}

export default new AuthController();