import jwt from "jsonwebtoken";

export function authenticateToken(request, response, next) {
  const authorization = request.headers.authorization;

  if (!authorization?.startsWith("Bearer ")) {
    return response.status(401).json({
      success: false,
      message: "Authentication token is missing.",
    });
  }

  const token = authorization.slice(7).trim();

  if (!token) {
    return response.status(401).json({
      success: false,
      message: "Authentication token is missing.",
    });
  }

  try {
    const secret = process.env.JWT_SECRET?.trim();
    if (!secret) {
      return response.status(500).json({
        success: false,
        message: "Server authentication configuration is unavailable.",
      });
    }

    const decoded = jwt.verify(token, secret);
    request.user = {
      id: decoded.id,
      role: decoded.role,
    };
    next();
  } catch (error) {
    const expired = error instanceof jwt.TokenExpiredError;
    return response.status(401).json({
      success: false,
      message: expired ? "Authentication token has expired." : "Authentication token is invalid.",
    });
  }
}
