// server/models/ListItem.js

const mongoose = require('mongoose');

const listItemSchema = new mongoose.Schema({
    firstName: { type: String, required: true },
    phone: { type: String, required: true },
    notes: { type: String },
    
    // Links the task to the agent it was distributed to
    assignedTo: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true 
    }, 
    
    // Tracks which admin uploaded the list
    uploadedBy: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User' 
    },
    
    status: { 
        type: String, 
        enum: ['new', 'contacted', 'completed'], 
        default: 'new' 
    }, 
}, { 
    timestamps: true 
});

const ListItem = mongoose.model('ListItem', listItemSchema);
module.exports = ListItem;