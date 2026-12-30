// Demo accounts published on the shop's own login page. They are not secrets.
// In a real project, passwords would come from CI secrets, never from the code.
const password = process.env.SHOP_PASSWORD || 'secret_sauce';

export const users = {
  standard: { username: 'standard_user', password },
  lockedOut: { username: 'locked_out_user', password },
  problem: { username: 'problem_user', password },
};
