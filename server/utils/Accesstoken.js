import jwt from 'jsonwebtoken'

export const GenerateAccessToken = (userId, role) => {
  const token = jwt.sign(
    { _id: userId, role: role },
    process.env.SECRET_KEY_JSON_WEB_TOKEN,
    { expiresIn: "6h" }
  );
  return token;
};