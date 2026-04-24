
// exports.adminRole = (req, res, next) => {
//     try {
//         if (!req.user || !req.user.isAdmin) {
//             return res.status(401).send({ message: "Access denied. Admin privileges required." });
//         }
//         next();
//     } catch (error) {
//         res.status(500).send({ message: "Error checking admin role" });
//     }
// }


exports.adminRole = (...allowedRoles) => {
    return (req, res, next) => {
        try {
            if (!req.user || !allowedRoles.includes(req.user.role)) {
                return res.status(401).send({ message: "Access denied. Admin privileges required." });
            }
            next();
    } catch (error) {
        res.status(500).send({ message: "Error checking admin role" });
    }
  }
}


