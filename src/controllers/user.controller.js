const { createClerkClient } = require('@clerk/clerk-sdk-node');

let clerkClient = null;
if (process.env.CLERK_SECRET_KEY) {
    clerkClient = createClerkClient({ secretKey: process.env.CLERK_SECRET_KEY });
}

const mapClerkUser = (u) => {
    // Preserve as much raw info as possible but prioritize id, email, role explicitly 
    // to mimic Supabase format
    return {
        ...u,
        id: u.id,
        email: u.emailAddresses && u.emailAddresses.length > 0 ? u.emailAddresses[0].emailAddress : null,
        role: u.publicMetadata?.role || 'operator',
    };
};

const getUsers = async (req, res) => {
    try {
        if (!clerkClient) {
            return res.status(500).json({ message: 'Clerk is not configured on the backend' });
        }

        // Fetch users from clerk
        const response = await clerkClient.users.getUserList();
        
        // Since different versions of Clerk SDK return either array directly or a PaginatedResource, 
        // handle both securely:
        const userList = Array.isArray(response) ? response : response.data;
        const users = userList.map(mapClerkUser);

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
        if (!clerkClient) {
            return res.status(500).json({ message: 'Clerk is not configured on the backend' });
        }

        const user = await clerkClient.users.getUser(userId);

        if (user.publicMetadata?.role === newRole) {
            return res.json({ message: 'User already has this role', user: mapClerkUser(user) });
        }

        // Updating user's metadata in Clerk
        const updatedUserRaw = await clerkClient.users.updateUserMetadata(userId, {
            publicMetadata: {
                role: newRole
            }
        });

        res.json({ message: 'User role updated', user: mapClerkUser(updatedUserRaw) });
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
