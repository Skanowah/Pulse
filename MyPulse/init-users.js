// init-users.js - User and Message Initialization for POLYTRA AFRICA

// ==============================================
// USER MANAGEMENT FUNCTIONS
// ==============================================

// Initialize users if not exists
function initializeUsers() {
    if (!localStorage.getItem('users')) {
        const users = [
            {
                id: 1,
                username: 'admin',
                password: 'admin123',
                name: 'System Administrator',
                email: 'admin@polytra-africa.admin.com',
                role: 'admin',
                department: 'IT',
                phone: '+254 700 000 001',
                createdAt: '2024-01-15T08:00:00Z',
                lastLogin: null,
                status: 'active',
                avatarColor: '#0078D4'
            },
            {
                id: 2,
                username: 'john_doe',
                password: 'user123',
                name: 'John Doe',
                email: 'john.doe@polytra-africa.com',
                role: 'user',
                department: 'Sales',
                phone: '+254 700 000 002',
                createdAt: '2024-01-20T09:30:00Z',
                lastLogin: null,
                status: 'active',
                avatarColor: '#28a745'
            },
            {
                id: 3,
                username: 'jane_smith',
                password: 'user123',
                name: 'Jane Smith',
                email: 'jane.smith@polytra-africa.com',
                role: 'user',
                department: 'Operations',
                phone: '+254 700 000 003',
                createdAt: '2024-01-25T10:15:00Z',
                lastLogin: null,
                status: 'active',
                avatarColor: '#dc3545'
            }
        ];
        
        localStorage.setItem('users', JSON.stringify(users));
        console.log('✅ Users initialized successfully!');
    }
    
    // Initialize message storage
    initializeMessages();
    
    console.log('🚀 User Management System Initialized!');
}

// ==============================================
// MESSAGE MANAGEMENT FUNCTIONS
// ==============================================

// Initialize message storage - UPDATED FOR INTERCONNECTION
function initializeMessages() {
    // Initialize chatMessages (used in chat.html)
    if (!localStorage.getItem('chatMessages')) {
        const currentDate = new Date();
        
        const chatMessages = [
            {
                id: 1,
                sender: 'admin',
                recipient: 'john_doe',
                content: 'Welcome to the POLYTRA AFRICA messaging system, John!',
                timestamp: new Date(currentDate.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
                read: true,
                type: 'text'
            },
            {
                id: 2,
                sender: 'john_doe',
                recipient: 'admin',
                content: 'Thank you! Looking forward to using this system.',
                timestamp: new Date(currentDate.getTime() - 2 * 24 * 60 * 60 * 1000 + 3600000).toISOString(),
                read: true,
                type: 'text'
            },
            {
                id: 3,
                sender: 'jane_smith',
                recipient: 'admin',
                content: 'I need help with the exports monitoring dashboard.',
                timestamp: new Date(currentDate.getTime() - 12 * 60 * 60 * 1000).toISOString(),
                read: true,
                type: 'text'
            }
        ];
        
        localStorage.setItem('chatMessages', JSON.stringify(chatMessages));
        console.log('✅ Chat messages initialized successfully!');
    }
    
    // Initialize userMessages (used for individual user messages in ManageMessage.html)
    if (!localStorage.getItem('userMessages')) {
        const userMessages = [
            {
                id: 1,
                userId: 2, // john_doe
                username: 'john_doe',
                type: 'support',
                subject: 'Dashboard access issue',
                message: 'I cannot access the Power BI dashboard. Please help.',
                status: 'resolved',
                adminReply: 'Access has been granted. Please try again.',
                timestamp: new Date().toISOString(),
                priority: 'high'
            },
            {
                id: 2,
                userId: 3, // jane_smith
                username: 'jane_smith',
                type: 'feature_request',
                subject: 'Export functionality',
                message: 'Can we add export to CSV feature in the dashboard?',
                status: 'pending',
                adminReply: '',
                timestamp: new Date().toISOString(),
                priority: 'medium'
            }
        ];
        
        localStorage.setItem('userMessages', JSON.stringify(userMessages));
        console.log('✅ User messages initialized successfully!');
    }
    
    // Initialize adminMessages (used for system-wide announcements in ManageMessage.html)
    if (!localStorage.getItem('adminMessages')) {
        const adminMessages = [
            {
                id: 1,
                title: 'System Maintenance',
                content: 'Scheduled maintenance this weekend. System will be unavailable from 10 PM to 2 AM.',
                type: 'announcement',
                audience: 'all',
                timestamp: new Date().toISOString(),
                author: 'admin',
                status: 'active'
            },
            {
                id: 2,
                title: 'New Dashboard Features',
                content: 'New tracking dashboard has been added. Check it out!',
                type: 'update',
                audience: 'all',
                timestamp: new Date().toISOString(),
                author: 'admin',
                status: 'active'
            }
        ];
        
        localStorage.setItem('adminMessages', JSON.stringify(adminMessages));
        console.log('✅ Admin messages initialized successfully!');
    }
}

// ==============================================
// MESSAGE INTERCONNECTION FUNCTIONS
// ==============================================

// Send message from chat.html - UPDATED TO SYNC WITH ManageMessage.html
function sendChatMessage(sender, recipient, content, type = 'text') {
    const chatMessages = JSON.parse(localStorage.getItem('chatMessages')) || [];
    
    const newMessage = {
        id: Date.now(),
        sender: sender,
        recipient: recipient,
        content: content,
        timestamp: new Date().toISOString(),
        read: false,
        type: type
    };
    
    chatMessages.push(newMessage);
    localStorage.setItem('chatMessages', JSON.stringify(chatMessages));
    
    // ALSO create a userMessage entry if recipient is admin OR sender is admin
    // This ensures messages appear in ManageMessage.html
    if (recipient === 'admin' || sender === 'admin') {
        const otherParty = recipient === 'admin' ? sender : recipient;
        const user = getUserByUsername(otherParty);
        
        if (user) {
            createUserMessage({
                userId: user.id,
                username: otherParty,
                type: 'chat',
                subject: `Chat with ${sender === 'admin' ? 'Admin' : otherParty}`,
                message: content,
                status: 'new',
                adminReply: '',
                timestamp: newMessage.timestamp,
                priority: 'normal'
            });
        }
    }
    
    console.log(`✅ Chat message sent from "${sender}" to "${recipient}"`);
    return { success: true, message: newMessage };
}

// Create user message (for ManageMessage.html)
function createUserMessage(messageData) {
    const userMessages = JSON.parse(localStorage.getItem('userMessages')) || [];
    
    const newMessage = {
        id: Date.now(),
        userId: messageData.userId,
        username: messageData.username,
        type: messageData.type || 'general',
        subject: messageData.subject || 'No Subject',
        message: messageData.message,
        status: messageData.status || 'new',
        adminReply: messageData.adminReply || '',
        timestamp: messageData.timestamp || new Date().toISOString(),
        priority: messageData.priority || 'normal'
    };
    
    userMessages.push(newMessage);
    localStorage.setItem('userMessages', JSON.stringify(userMessages));
    
    console.log(`✅ User message created for "${messageData.username}"`);
    return { success: true, message: newMessage };
}

// Get all messages for ManageMessage.html
function getAllUserMessages() {
    return JSON.parse(localStorage.getItem('userMessages')) || [];
}

// Get all admin messages for ManageMessage.html
function getAllAdminMessages() {
    return JSON.parse(localStorage.getItem('adminMessages')) || [];
}

// Get user by username
function getUserByUsername(username) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    return users.find(user => user.username === username);
}

// Update user message status (for ManageMessage.html)
function updateUserMessageStatus(messageId, status, adminReply = '') {
    const userMessages = JSON.parse(localStorage.getItem('userMessages')) || [];
    const messageIndex = userMessages.findIndex(msg => msg.id === messageId);
    
    if (messageIndex !== -1) {
        userMessages[messageIndex].status = status;
        if (adminReply) {
            userMessages[messageIndex].adminReply = adminReply;
            userMessages[messageIndex].resolvedAt = new Date().toISOString();
        }
        
        localStorage.setItem('userMessages', JSON.stringify(userMessages));
        
        // ALSO send a chat message notification to the user
        const message = userMessages[messageIndex];
        if (adminReply) {
            sendChatMessage('admin', message.username, adminReply, 'notification');
        }
        
        return { success: true, message: userMessages[messageIndex] };
    }
    
    return { success: false, message: 'Message not found!' };
}

// Delete user message
function deleteUserMessage(messageId) {
    const userMessages = JSON.parse(localStorage.getItem('userMessages')) || [];
    const filteredMessages = userMessages.filter(msg => msg.id !== messageId);
    localStorage.setItem('userMessages', JSON.stringify(filteredMessages));
    return { success: true };
}

// Create admin announcement
function createAdminAnnouncement(title, content, type = 'announcement', audience = 'all') {
    const adminMessages = JSON.parse(localStorage.getItem('adminMessages')) || [];
    
    const newAnnouncement = {
        id: Date.now(),
        title: title,
        content: content,
        type: type,
        audience: audience,
        timestamp: new Date().toISOString(),
        author: 'admin',
        status: 'active'
    };
    
    adminMessages.push(newAnnouncement);
    localStorage.setItem('adminMessages', JSON.stringify(adminMessages));
    
    // ALSO send as a chat message to all users
    const users = JSON.parse(localStorage.getItem('users')) || [];
    users.forEach(user => {
        if (user.username !== 'admin') {
            sendChatMessage('admin', user.username, `${title}: ${content}`, 'announcement');
        }
    });
    
    console.log(`✅ Admin announcement created: "${title}"`);
    return { success: true, announcement: newAnnouncement };
}

// ==============================================
// CHAT.HTML SPECIFIC FUNCTIONS
// ==============================================

// Get chat messages between two users
function getChatMessagesBetweenUsers(user1, user2) {
    const chatMessages = JSON.parse(localStorage.getItem('chatMessages')) || [];
    return chatMessages.filter(msg => 
        (msg.sender === user1 && msg.recipient === user2) ||
        (msg.sender === user2 && msg.recipient === user1)
    ).sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
}

// Get user conversations for chat.html
function getUserChatConversations(username) {
    const chatMessages = JSON.parse(localStorage.getItem('chatMessages')) || [];
    const conversations = new Set();
    
    chatMessages.forEach(msg => {
        if (msg.sender === username || msg.recipient === username) {
            const otherUser = msg.sender === username ? msg.recipient : msg.sender;
            conversations.add(otherUser);
        }
    });
    
    return Array.from(conversations);
}

// ==============================================
// AUTHENTICATION FUNCTIONS
// ==============================================

// Authenticate user
function authenticateUser(username, password) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
        // Update last login
        user.lastLogin = new Date().toISOString();
        localStorage.setItem('users', JSON.stringify(users));
        
        return { 
            success: true, 
            user: {
                id: user.id,
                username: user.username,
                name: user.name,
                email: user.email,
                role: user.role,
                department: user.department,
                avatarColor: user.avatarColor
            }
        };
    }
    
    return { success: false, message: 'Invalid username or password!' };
}

// ==============================================
// GLOBAL FUNCTIONS EXPORT
// ==============================================

// Make functions available globally
window.MessageSystem = {
    // Initialization
    initialize: initializeUsers,
    
    // Chat functions (for chat.html)
    sendChatMessage,
    getChatMessagesBetweenUsers,
    getUserChatConversations,
    
    // Message management functions (for ManageMessage.html)
    getAllUserMessages,
    getAllAdminMessages,
    createUserMessage,
    updateUserMessageStatus,
    deleteUserMessage,
    createAdminAnnouncement,
    
    // Authentication
    authenticateUser,
    
    // User functions
    getUserByUsername,
    
    // Utility
    formatDate: function(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-GB', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    },
    
    getUserInitials: function(name) {
        if (!name) return '??';
        return name.split(' ')
            .map(word => word[0])
            .join('')
            .toUpperCase()
            .substring(0, 2);
    }
};

// ==============================================
// EVENT LISTENERS FOR REAL-TIME UPDATES
// ==============================================

// Custom event for message updates
function triggerMessageUpdate() {
    const event = new CustomEvent('messagesUpdated');
    window.dispatchEvent(event);
}

// Listen for storage changes (cross-tab communication)
window.addEventListener('storage', function(e) {
    if (e.key === 'chatMessages' || e.key === 'userMessages' || e.key === 'adminMessages') {
        triggerMessageUpdate();
    }
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeUsers();
});

console.log('🚀 Message System Initialized with Interconnection!');