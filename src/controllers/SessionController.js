/*
index: list sessions
store: create session
show: list an unique session
update: update session
destroy: delete session
*/

import User from "../models/User";

class SessionController {
  async store(req, res) {
    const { email } = req.body;

    let user = await User.findOne({ email });

    if (!user) {
      try {
        user = await User.create({ email });
      } catch (error) {
        throw error;
      }
    }

    return res.json(user);
  }
}

export default new SessionController();
