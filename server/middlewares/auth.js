import jwt from 'jsonwebtoken'

const userAuth = (req, res, next) => {
    const { token } = req.headers;

    if (!token) {
        return res.json({ success: false, message: "Not Authorized. Login Again" });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (!decoded.id) {
            return res.json({ success: false, message: "Not Authorized" });
        }

        req.userId = decoded.id;  // ✔ STORE HERE
        next();

    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
};

export default userAuth;
