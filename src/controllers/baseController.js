class BaseController {
  asyncHandler(fn) {
    return async (req, res, next) => {
      try {
        await fn(req, res, next);
      } catch (error) {
        this.handleError(error, res);
      }
    };
  }

  handleError(error, res) {
    if (error.message.includes("NOT_FOUND")) {
      return res.status(404).json({
        error: error.message.replace("NOT_FOUND: ", ""),
      });
    }
    if (error.message.includes("BAD_REQUEST")) {
      return res.status(400).json({
        error: error.message.replace("BAD_REQUEST: ", ""),
      });
    }
    return res.status(500).json({ error: error.message });
  }
}

export default BaseController;
