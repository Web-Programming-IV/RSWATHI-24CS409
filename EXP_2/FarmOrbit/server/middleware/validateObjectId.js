import mongoose from "../config/database.js";
import createHttpError from "./createHttpError.js";

function validateObjectId(parameterName) {
  return (request, _response, next) => {
    if (!mongoose.isObjectIdOrHexString(request.params[parameterName])) {
      next(createHttpError(400, `The ${parameterName} must be a valid MongoDB ObjectId.`));
      return;
    }

    next();
  };
}

export default validateObjectId;
