const supabase = require('../lib/supabase');

const getUsers = async (req, res) => {
    try {
        // Note: This requires the SUPABASE_KEY in .env to be the SERVICE ROLE KEY
        const { data: { users }, error } = await supabase.auth.admin.listUsers();

        if (error) {
            throw error;
        }

        res.json(users);
    } catch (error) {
        console.error('Error fetching users:', error.message);
        res.status(500).json({
            message: 'Failed to fetch users',
            error: error.message,
        });
    }
};

const updateUserRole = async (req, res) => {
    const { userId, newRole } = req.body || {};

    if (!userId || !newRole) {
        return res.status(400).json({ message: 'userId and newRole are required' });
    }

    try {
        const { data: { user }, error: fetchError } = await supabase.auth.admin.getUserById(userId);

        if (fetchError) throw fetchError;

        if (user.role === newRole) {
            return res.json({ message: 'User already has this role', user });
        }

        const { data: { user: updatedUser }, error: updateError } = await supabase.auth.admin.updateUserById(
            userId,
            { role: newRole }
        );

        if (updateError) throw updateError;

        res.json({ message: 'User role updated', user: updatedUser });
    } catch (error) {
        console.error('Error updating user role:', error.message);
        res.status(500).json({
            message: 'Failed to update user role',
            error: error.message,
        });
    }
};

module.exports = {
    getUsers,
    updateUserRole,
};
