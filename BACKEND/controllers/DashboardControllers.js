const { connectToDatabase } = require('../config/db');
const logger = require('../utils/logger');
const path = require('path');
const fs = require('fs');
const { ObjectId } = require("mongodb");

// login
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Connect to MongoDB
        const db = await connectToDatabase();

        // Find the user by email
        const user = await db.collection('users').findOne({ email });

        // Email not found
        if (!user) {
            return res.status(400).json({
                success: false,
                message: "Email not registered.",
            });
        }

        // Password mismatch (ensure you're comparing same types, cast if needed)
        if (String(user.password) !== String(password)) {
            return res.status(400).json({
                success: false,
                message: "Invalid password.",
            });
        }

        // Success
        return res.status(200).json({
            success: true,
            message: "Login successful!",
            user: {
                _id: user._id,
                email: user.email,
                role_id: user.role_id,
                user_id: user.user_id,
            },
        });

    } catch (error) {
        logger.error("Login error:", error);
        return res.status(500).json({
            success: false,
            message: "Server error. Please try again.",
        });
    }
};

async function getNextSequenceValue(db, sequenceName) {
    const result = await db.collection('counters').findOneAndUpdate(
        { _id: sequenceName },
        { $inc: { sequence_value: 1 } },
        { returnDocument: 'after', upsert: true }
    );

    if (!result.value) {
        // document was just created by upsert
        const doc = await db.collection('counters').findOne({ _id: sequenceName });
        return doc.sequence_value;
    }

    return result.value.sequence_value;
}
  
// CreateProducts
const CreateProducts = async (req, res) => {
    try {
        const db = await connectToDatabase();

        // get next product_id
        const product_id = await getNextSequenceValue(db, 'product_id');

        // Extract form fields
        const {
            name,
            quantity,
            price,
            gst,
            discount,
            pakingfee,
            weight,
            description,
            information,
        } = req.body;

        const files = req.files;

        if (!files.main_img || files.main_img.length === 0) {
            return res.status(400).json({ success: false, message: 'Main image is required.' });
        }

        const productData = {
            product_id,  // <-- newly added sequential ID here
            name,
            quantity: parseFloat(quantity),
            price: parseFloat(price),
            gst: parseInt(gst),
            discount: parseFloat(discount),
            pakingfee: parseFloat(pakingfee),
            weight: parseFloat(weight),
            description,
            information,
            dp: files.main_img[0].filename,
            sub_img_1: files.sub_img_1?.[0]?.filename || null,
            sub_img_2: files.sub_img_2?.[0]?.filename || null,
            sub_img_3: files.sub_img_3?.[0]?.filename || null,
            sub_img_4: files.sub_img_4?.[0]?.filename || null,
            product_specifications: files.product_specifications?.[0]?.filename || null,
            created_at: new Date(),
            status: true,
            product_type: "Latest Products",
        };

        await db.collection('products').insertOne(productData);

        return res.status(201).json({ success: true, message: 'Product created successfully!', product_id });
    } catch (error) {
        console.error("CreateProducts error:", error);
        return res.status(500).json({ success: false, message: 'Failed to create product.' });
    }
};

// FetchProducts
const FetchProducts = async (req, res) => {
    try {
        const db = await connectToDatabase();

        const products = await db.collection('products').find().toArray();

        return res.status(200).json({
            success: true,
            message: products.length > 0 ? 'Products fetched successfully.' : 'No products found.',
            products: products
        });

    } catch (error) {
        console.error("FetchProducts error:", error);
        return res.status(500).json({
            success: false,
            message: 'Failed to fetch products.',
            products: []
        });
    }
};

// Update Product
const UpdateProduct = async (req, res) => {
    try {
        const db = await connectToDatabase();
        const productId = req.body.product_id;  // custom product_id (not MongoDB _id)

        if (!productId) {
            return res.status(400).json({ success: false, message: "product_id is required." });
        }

        // Extract fields
        const {
            name,
            quantity,
            price,
            gst,
            discount,
            pakingfee,
            weight,
            description,
            information,
            status,
            product_type,
        } = req.body;
        
        const files = req.files || {};

        // Build update object
        const updateData = {
            name,
            quantity: parseFloat(quantity),
            price: parseFloat(price),
            gst: parseInt(gst),
            discount: parseFloat(discount),
            pakingfee: parseFloat(pakingfee),
            weight: parseFloat(weight),
            description,
            information,
            status: status === 'true' || status === true,
            modified_date: new Date(),
            product_type,
        };

        // Optional file updates
        if (files.main_img?.[0]) updateData.dp = files.main_img[0].filename;
        if (files.sub_img_1?.[0]) updateData.sub_img_1 = files.sub_img_1[0].filename;
        if (files.sub_img_2?.[0]) updateData.sub_img_2 = files.sub_img_2[0].filename;
        if (files.sub_img_3?.[0]) updateData.sub_img_3 = files.sub_img_3[0].filename;
        if (files.sub_img_4?.[0]) updateData.sub_img_4 = files.sub_img_4[0].filename;
        if (files.product_specifications?.[0]) updateData.product_specifications = files.product_specifications[0].filename;

        // Update using custom product_id
        const result = await db.collection('products').updateOne(
            { product_id: parseInt(productId) },
            { $set: updateData }
        );

        if (result.modifiedCount === 1) {
            return res.status(200).json({ success: true, message: "Product updated successfully." });
        } else {
            return res.status(404).json({ success: false, message: "Product not found or no changes made." });
        }

    } catch (error) {
        console.error("UpdateProduct error:", error);
        return res.status(500).json({ success: false, message: "Failed to update product." });
    }
};

//Fetch User Message
const FetchUserMessage = async (req, res) => {
    try {
        const db = await connectToDatabase();

        const UserMessage = await db.collection('messages').find().toArray();

        return res.status(200).json({
            success: true,
            message: UserMessage.length > 0 ? 'User Message fetched successfully.' : 'No message found.',
            UserMessage: UserMessage
        });

    } catch (error) {
        console.error("FetchUserMessage error:", error);
        return res.status(500).json({
            success: false,
            message: 'Failed to fetch user messages.',
            UserMessage: []
        });
    }
};

// Fetch Profile
const FetchProfile = async (req, res) => {
    try {
        const db = await connectToDatabase();
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                success: false,
                message: 'Email is required.'
            });
        }

        const user = await db.collection('users').findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found.',
                Profile: null
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Profile fetched successfully.',
            Profile: user
        });

    } catch (error) {
        console.error("FetchProfile error:", error);
        return res.status(500).json({
            success: false,
            message: 'Failed to fetch profile.',
            Profile: null
        });
    }
};

// Update Profile
const UpdateProfile = async (req, res) => {
    try {
        const db = await connectToDatabase();
        const { user_id, name, email, password, phone, role_id } = req.body;

        if (!user_id) {
            return res.status(400).json({ success: false, message: 'user_id is required' });
        }

        // Build update object conditionally
        const updateData = {};

        if (name) updateData.name = name;
        if (email) updateData.email = email;

        if (password) {
            // Store password exactly as string (e.g., "1234")
            updateData.password = parseInt(password);
        }

        if (role_id) updateData.role_id = role_id;

        if (phone) {
            const phoneNum = parseInt(phone, 10);
            if (!isNaN(phoneNum)) {
                updateData.phone = phoneNum; // store as number
            }
        }

        const result = await db.collection('users').updateOne(
            { user_id: parseInt(user_id, 10) },  // user_id as number
            { $set: updateData }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        return res.status(200).json({
            success: true,
            message: 'Profile updated successfully'
        });

    } catch (error) {
        console.error("UpdateProfile error:", error);
        return res.status(500).json({
            success: false,
            message: 'Failed to update profile'
        });
    }
};

// Fetch Manage Orders
const FetchManageOrders = async (req, res) => {
    try {
        const db = await connectToDatabase();

        const ManageOrders = await db.collection('orders').find().toArray();

        return res.status(200).json({
            success: true,
            message: ManageOrders.length > 0 ? 'Manage Orders fetched successfully.' : 'No orders found.',
            ManageOrders: ManageOrders
        });

    } catch (error) {
        console.error("FetchManageOrders error:", error);
        return res.status(500).json({
            success: false,
            message: 'Failed to fetch manage orders.',
            ManageOrders: []
        });
    }
};

// Update Order Status
const updateOrderStatus = async (req, res) => {
    try {
        const { _id, orderStatus, modified_by } = req.body;

        if (!_id || !orderStatus || !modified_by) {
            return res.status(400).json({
                success: false,
                message: 'Missing required fields.',
            });
        }

        const db = await connectToDatabase();
        const ordersCollection = db.collection('orders');

        const result = await ordersCollection.updateOne(
            { _id: new ObjectId(_id) }, // Finds by ObjectId
            {
                $set: {
                    orderStatus,               
                    modified_by,                
                    modifiedDate: new Date()  
                },
            }
        );        

        if (result.matchedCount === 0) {
            return res.status(404).json({
                success: false,
                message: 'Order not found.',
            });
        }

        return res.status(200).json({
            success: true,
            message: `Order status updated successfully.`,
        });

    } catch (error) {
        console.error('Update Order Error:', error);
        return res.status(500).json({
            success: false,
            message: 'Internal server error.',
        });
    }
};

// Update Order Tracking

// const updateOrderTracking = async (req, res) => {
//     try {
//         const { _id, estimatedDeliveryDate, packingDate, shippedDate, deliveredDate, modified_by } = req.body;

//         if (!_id || !modified_by) {
//             return res.status(400).json({
//                 success: false,
//                 message: 'Missing required fields.',
//             });
//         }


//         if (!id || !estimatedDeliveryDate) {
//             return { error: true, status: 400, message: 'Order ID and Estimated Delivery Date are required' };
//         }

//         const dbRef = db.ref('orders');

//         // Check if order exists
//         const snapshot = await dbRef.child(id).once('value');
//         if (!snapshot.exists()) {
//             return { error: true, status: 404, message: 'Order not found' };
//         }

//         const existing = snapshot.val();

//         // Determine new status
//         let status = "Confirmed";
//         if (deliveredDate) status = "Delivered";
//         else if (shippedDate) status = "Shipped";
//         else if (packingDate) status = "Packing";

//         // Prepare updated values
//         const updates = {
//             estimatedDeliveryDate,
//             packingDate: packingDate || "",
//             shippedDate: shippedDate || "",
//             deliveredDate: deliveredDate || "",
//             orderStatus: status,
//             modified_by
//         };

//         // Compare existing values with incoming updates
//         const hasChanges = (
//             existing.estimatedDeliveryDate !== updates.estimatedDeliveryDate ||
//             existing.packingDate !== updates.packingDate ||
//             existing.shippedDate !== updates.shippedDate ||
//             existing.deliveredDate !== updates.deliveredDate ||
//             existing.orderStatus !== updates.status
//         );

//         if (!hasChanges) {
//             return {
//                 error: false,
//                 status: 200,
//                 message: "No changes detected in order tracking details.",
//             };
//         }

//         updates.modified_date = new Date().toISOString(); // Add modified date

//         await dbRef.child(id).update(updates);

//         return {
//             error: false,
//             status: 200,
//             message: `Order tracking updated successfully`,
//         };
//     } catch (error) {
//         console.error('Error in UpdateOrderTracking:', error);
//         return { error: true, status: 500, message: 'Internal Server Error: Failed to update order tracking' };
//     }
// };


// Update Order Tracking
const updateOrderTracking = async (req, res) => {
    try {
        const {
            customOrderId,
            estimatedDeliveryDate,
            packingDate,
            shippedDate,
            deliveredDate,
            modified_by
        } = req.body;

        // Validate required fields
        if (!customOrderId || !estimatedDeliveryDate) {
            return res.status(400).json({
                success: false,
                message: "customOrderId & estimatedDeliveryDate are required.",
            });
        }

        const db = await connectToDatabase();
        const ordersCollection = db.collection('orders');

        // Find the order by customOrderId
        const existingOrder = await ordersCollection.findOne({ customOrderId });

        if (!existingOrder) {
            return res.status(404).json({
                success: false,
                message: "Order not found.",
            });
        }

        // Determine new orderStatus
        let orderStatus = "Confirmed";
        if (deliveredDate) {
            orderStatus = "Delivered";
        } else if (shippedDate) {
            orderStatus = "Shipped";
        } else if (packingDate) {
            orderStatus = "Packing";
        }

        // Prepare updates
        const updates = {
            estimatedDeliveryDate,
            packingDate: packingDate || "",
            shippedDate: shippedDate || "",
            deliveredDate: deliveredDate || "",
            orderStatus,
            updatedAt: new Date().toISOString(),
            modified_by,
        };

        // Check for changes
        const hasChanges =
            existingOrder.estimatedDeliveryDate !== updates.estimatedDeliveryDate ||
            existingOrder.packingDate !== updates.packingDate ||
            existingOrder.shippedDate !== updates.shippedDate ||
            existingOrder.deliveredDate !== updates.deliveredDate ||
            existingOrder.orderStatus !== updates.orderStatus;

        if (!hasChanges) {
            return res.status(200).json({
                success: true,
                message: "No changes detected in order tracking.",
            });
        }

        // Update the document
        await ordersCollection.updateOne(
            { customOrderId },
            { $set: updates }
        );

        return res.status(200).json({
            success: true,
            message: "Order tracking updated successfully.",
        });

    } catch (error) {
        console.error("Error in updateOrderTracking:", error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error: Failed to update order tracking.",
        });
    }
};

module.exports = { login, CreateProducts, FetchProducts, UpdateProduct, FetchUserMessage, FetchProfile, UpdateProfile, FetchManageOrders, updateOrderStatus, updateOrderTracking };
