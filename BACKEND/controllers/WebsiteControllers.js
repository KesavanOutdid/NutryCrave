const { connectToDatabase } = require('../config/db');
const logger = require('../utils/logger');
const { ObjectId } = require('mongodb');
const crypto = require('crypto');
const razorpay = require('../services/Razorpay');

const sendMessage = async (req, res) => {
    try {
        const formData = req.body;

        // Connect to DB
        const db = await connectToDatabase();

        // Insert into "messages" collection
        const result = await db.collection('messages').insertOne(formData);

        logger.info(`New message saved with id: ${result.insertedId}`);

        return res.status(200).json({
            success: true,
            message: "Message received and saved successfully!",
            data: { id: result.insertedId },
        });

    } catch (error) {
        logger.error("Error saving message:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to save the message, please try again.",
        });
    }
};

// register
const register = async (req, res) => {
    const { name, email, phone, password } = req.body;

    if (!email || !name || !phone || !password) {
        return res.status(400).json({ message: 'All fields are required.' });
    }

    try {
        const db = await connectToDatabase();
        const usersCollection = db.collection('users');

        // Check for duplicate email
        const existingUser = await usersCollection.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'Email already exists.' });
        }

        // Get next user_id by finding the highest existing user_id
        const lastUser = await usersCollection
            .find({})
            .sort({ user_id: -1 })
            .limit(1)
            .toArray();

        const user_id = lastUser.length > 0 ? lastUser[0].user_id + 1 : 1;

        // Create user object
        const createDate = new Date();
        const createdBy = email;
        const role_id = 2;
        const role_name = 'EndUser';

        const newUser = {
            user_id,
            name,
            email,
            phone,
            password,
            createDate,
            createdBy,
            role_id,
            role_name,
            status: true,
        };

        // Insert new user
        await usersCollection.insertOne(newUser);

        return res.status(200).json({ message: 'User registered successfully.', user_id });

    } catch (error) {
        console.error('Registration error:', error);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
};

// login
const login = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'All fields are required.' });
    }

    try {
        const db = await connectToDatabase();
        const usersCollection = db.collection('users');
        // const cartCollection = db.collection('cart');

        // Find user by email
        const user = await usersCollection.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: 'Email not registered.' });
        }

        // Check if password matches
        if (user.password !== password) {
            return res.status(401).json({ message: 'Incorrect password.' });
        }

        // Check account status
        if (user.status === false) {
            return res.status(403).json({ message: 'Account is deactivated. Please contact support.' });
        }

        // Count user's cart items
        // const cartTotalCount = await cartCollection.countDocuments({ user_id: user.user_id });

        // Return success response with user + cart count
        return res.status(200).json({
            message: 'Login successful.',
            data: {
                user_id: user.user_id,
                name: user.name,
                email: user.email,
                role_id: user.role_id,
                role_name: user.role_name,
                // cartTotalCount
            }
        });

    } catch (error) {
        console.error('Login error:', error);
        return res.status(500).json({
            message: 'Failed to login, please try again.',
        });
    }
};

// Fetch fetchAllProducts
const fetchAllProducts = async (req, res) => {
    try {
        const db = await connectToDatabase();

        // const allProducts = await db.collection('products').find().toArray();

        // Fetch only products where status is true
        const allProducts = await db.collection('products').find({ status: true }).toArray();

        return res.status(200).json({
            success: true,
            message: allProducts.length > 0 ? 'Fetch all products successfully.' : 'No product found.',
            allProducts: allProducts
        });

    } catch (error) {
        console.error("fetchAllProducts error:", error);
        return res.status(500).json({
            success: false,
            message: 'Failed to fetch all products.',
            allProducts: []
        });
    }
};

// Add to cart
const cartAdd = async (req, res) => {
    try {
        const cartItem = req.body;
        const {
            email, product_id, name, image, price,
            quantity,
            total,
            user_id,
            gst, discount, pakingfee, weight,
        } = cartItem;

        if (!email || !product_id || !user_id || !name || !quantity) {
            return res.status(400).json({ message: 'Missing required fields.' });
        }

        const db = await connectToDatabase();
        const cartCollection = db.collection('cart');
        const productCollection = db.collection('products');

        // Get product stock from products table
        const product = await productCollection.findOne({ product_id });
        if (!product) {
            return res.status(404).json({ message: 'Product not found.' });
        }

        // Check existing cart entry
        const existingCartItem = await cartCollection.findOne({ product_id, user_id });

        let updatedQty = quantity;
        if (existingCartItem) {
            updatedQty = existingCartItem.quantity + quantity;
        }

        if (updatedQty > product.quantity) {
            return res.status(400).json({
                message: `Currently in stock: ${product.quantity}. You've already added the maximum available quantity. You can't add more.`,
            });
        }

        if (existingCartItem) {
            const updatedTotal = price * updatedQty;
            await cartCollection.updateOne(
                { cart_id: existingCartItem.cart_id },
                {
                    $set: {
                        quantity: updatedQty,
                        total: updatedTotal,
                        modified_at: new Date()
                    }
                }
            );
            return res.status(200).json({
                message: 'Cart updated successfully.',
                data: {
                    cart_id: existingCartItem.cart_id,
                    quantity: updatedQty,
                    total: updatedTotal,
                }
            });
        } else {
            const lastCart = await cartCollection.find().sort({ cart_id: -1 }).limit(1).toArray();
            const lastId = lastCart.length > 0 ? lastCart[0].cart_id : 0;

            const newCartItem = {
                ...cartItem,
                cart_id: lastId + 1,
                created_at: new Date()
            };

            await cartCollection.insertOne(newCartItem);

            return res.status(200).json({
                message: 'Cart added successfully.',
                data: newCartItem
            });
        }

    } catch (error) {
        console.error('cart error:', error);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
};

// Fetch Cart products
const fetchCartProducts = async (req, res) => {
    try {
        const { email, user_id } = req.body;

        if (!email || !user_id) {
            return res.status(400).json({
                success: false,
                message: 'Email and user_id are required.',
                cartProducts: []
            });
        }

        const db = await connectToDatabase();
        const cartCollection = db.collection('cart');

        // Filter by user_id and email
        const cartProducts = await cartCollection.find({
            email: email,
            user_id: user_id
        }).toArray();

        return res.status(200).json({
            success: true,
            message: cartProducts.length > 0
                ? 'Fetched user cart products successfully.'
                : 'No cart products found for this user.',
            cartProducts: cartProducts
        });

    } catch (error) {
        console.error("fetchCartProducts error:", error);
        return res.status(500).json({
            success: false,
            message: 'Failed to fetch cart products.',
            cartProducts: []
        });
    }
};

// Add cart page
const cartPageAdd = async (req, res) => {
    try {
        const { cart_id, product_id, quantity } = req.body;

        if (!cart_id || !product_id || !quantity) {
            return res.status(400).json({ message: 'Missing required fields.' });
        }

        const db = await connectToDatabase();
        const cartCollection = db.collection('cart');
        const productsCollection = db.collection('products');

        // Step 1: Check product stock from products table
        const product = await productsCollection.findOne({ product_id });

        if (!product) {
            return res.status(404).json({ message: 'Product not found.' });
        }

        if (quantity > product.quantity) {
            return res.status(400).json({
                message: `Currently in stock: ${product.quantity}. You can't add more.`,
            });
        }

        // Step 2: Update cart quantity
        await cartCollection.updateOne(
            { cart_id, product_id },
            { $set: { quantity, modified_at: new Date() } }
        );

        return res.status(200).json({ message: 'Cart updated successfully.' });

    } catch (error) {
        console.error('Cart update error:', error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
};

// remove user cart product
const removeCartProduct = async (req, res) => {
    try {
        const { cart_id } = req.body;

        if (!cart_id) {
            return res.status(400).json({ message: 'Missing required fields.' });
        }

        const db = await connectToDatabase();
        const cartCollection = db.collection('cart');

        // Delete the cart item matching the cart_id
        const result = await cartCollection.deleteOne({ cart_id });

        if (result.deletedCount === 0) {
            return res.status(404).json({ message: 'Cart item not found.' });
        }

        return res.status(200).json({
            success: true,
            message: 'Item removed successfully.',
        });

    } catch (error) {
        console.error('Cart remove error:', error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
};

// generateOrderId
function generateOrderId() {
    const date = new Date().toISOString().slice(0, 10).replace(/-/g, ''); // e.g. 20250612
    const random = Math.random().toString(36).substr(2, 6).toUpperCase(); // 6-char random
    return `ORD-${date}-${random}`;
}

// Create Order
const order = async (req, res) => {
    try {
        const {
            user_id, firstName, lastName, phone, email, country, address1,
            address2, city, state, zip, orderProducts, grandTotal
        } = req.body;

        // Validate required fields
        if (!firstName || !phone || !email || !orderProducts?.length || !grandTotal) {
            return res.status(400).json({ message: 'Missing required fields' });
        }

        const db = await connectToDatabase();

        const user = await db.collection('users').findOne((req.user_id));
        if (!user) return res.status(404).json({ message: 'User not found' });

        // Generate Razorpay order
        const amountInPaise = Math.round(parseFloat(grandTotal) * 100);
        const razorpayOrder = await razorpay.orders.create({
            amount: amountInPaise,
            currency: 'INR',
            receipt: `order_rcptid_${Math.floor(Math.random() * 1000000)}`
        });

        // Generate order ID
        const customOrderId = generateOrderId();

        // Construct full address string
        const fullAddress = `${address1}, ${address2}, ${city}, ${state} - ${zip}, ${country}`;

        // Save order in DB
        const newOrder = {
            customOrderId,
            user_id,
            name: `${firstName} ${lastName}`,
            phone,
            email,
            deliveryAddress: fullAddress,
            orderProducts,
            grandTotal: parseFloat(grandTotal),
            razorpayOrderId: razorpayOrder.id,
            paymentStatus: 'Pending',
            orderStatus: 'Created',
            createdAt: new Date(),
            updatedAt: new Date(),
        };

        const orderResult = await db.collection('orders').insertOne(newOrder);
        const orderId = orderResult.insertedId;

        // Save payment info
        const paymentDoc = {
            user_id: user.user_id,
            orderId,
            razorpayOrderId: razorpayOrder.id,
            totalPrice: parseFloat(grandTotal),
            paymentStatus: 'Pending',
            createdAt: new Date(),
            updatedAt: new Date()
        };

        await db.collection('payments').insertOne(paymentDoc);

        // Generate Razorpay signature for verification
        const signatureBase = razorpayOrder.id + '|' + orderId.toString();
        const generatedSignature = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
            .update(signatureBase)
            .digest('hex');

        // Return result
        return res.status(200).json({
            status: 'success',
            message: 'Order created and Razorpay payment initiated',
            data: {
                orderId: customOrderId,
                razorpayOrder,
                razorpaySignature: generatedSignature,
                user: {
                    name: `${firstName} ${lastName}`,
                    email,
                    phone
                },
                deliveryAddress: fullAddress,
                orderProducts,
                grandTotal: parseFloat(grandTotal)
            }
        });

    } catch (err) {
        console.error('Error in order creation:', err);
        return res.status(500).json({ message: 'Failed to create order', error: err.message });
    }
};

// orderverify
const orderVerify = async (req, res) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId, orderProducts } = req.body;

        if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !orderId || !Array.isArray(orderProducts)) {
            return res.status(400).json({ message: 'Missing or invalid payment/order data' });
        }

        // Validate Razorpay Signature
        const generatedSignature = crypto
            .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
            .update(razorpay_order_id + "|" + razorpay_payment_id)
            .digest('hex');

        if (generatedSignature !== razorpay_signature) {
            return res.status(400).json({ status: "fail", message: 'Invalid signature' });
        }

        const db = await connectToDatabase();

        // Update payment record
        await db.collection('payments').updateOne(
            { razorpayOrderId: razorpay_order_id },
            {
                $set: {
                    paymentId: razorpay_payment_id,
                    razorpaySignature: razorpay_signature,
                    paymentStatus: 'Success',
                    updatedAt: new Date()
                }
            }
        );

        // Update order status
        await db.collection('orders').updateOne(
            { customOrderId: orderId },
            {
                $set: {
                    orderStatus: 'confirm',
                    paymentStatus: 'Success',
                    updatedAt: new Date()
                }
            }
        );

        // Process each ordered product
        const cartIds = [];

        for (const item of orderProducts) {
            const { product_id, quantity, cart_id } = item;

            if (!product_id || !quantity) continue;

            cartIds.push(cart_id);

            const product = await db.collection('products').findOne({ product_id });

            if (!product) {
                console.warn(`Product not found: ID ${product_id}`);
                continue;
            }

            if (product.quantity < quantity) {
                console.warn(`Insufficient stock for product ${product_id}. Available: ${product.quantity}, Ordered: ${quantity}`);
                continue;
            }

            // Decrease stock safely
            await db.collection('products').updateOne(
                { product_id },
                { $inc: { quantity: -quantity } }
            );
        }

        // Remove from cart
        if (cartIds.length > 0) {
            await db.collection('cart').deleteMany({ cart_id: { $in: cartIds } });
        }

        return res.status(200).json({
            status: "success",
            message: "Payment verified successfully"
        });

    } catch (err) {
        console.error("Error verifying payment:", err);
        return res.status(500).json({
            message: 'Internal server error',
            error: err.message
        });
    }
};

// orderProductList
const orderProductList = async (req, res) => {
    try {
        const { email, user_id } = req.body;

        if (!email || !user_id) {
            return res.status(400).json({
                success: false,
                message: 'Email and user_id are required.',
                orderProduct: []
            });
        }

        const db = await connectToDatabase();
        const cartCollection = db.collection('orders');

        // Filter by user_id and email
        const orderProduct = await cartCollection.find({
            //   email: email,
            user_id: user_id
        }).toArray();

        return res.status(200).json({
            success: true,
            message: orderProduct.length > 0
                ? 'Fetched user order products list successfully.'
                : 'No order products list found for this user.',
            orderProducts: orderProduct
        });

    } catch (error) {
        console.error("orderProductList error:", error);
        return res.status(500).json({
            success: false,
            message: 'Failed to fetch order products list.',
            orderProducts: []
        });
    }
}

// cartTotalCount
const cartTotalCount = async (req, res) => {
    try {
        const { email, user_id } = req.body;

        if (!email || !user_id) {
            return res.status(400).json({
                success: false,
                message: 'Email and user_id are required.',
                cartTotalCount: []
            });
        }

        const db = await connectToDatabase();
        const cartCollection = db.collection('cart');

        // Find items by user_id and email
        const query = { user_id, email };
        const cartItems = await cartCollection.find(query).toArray();

        // Calculate total quantity
        const totalCount = cartItems.reduce((sum, item) => sum + (item.quantity || 0), 0);

        return res.status(200).json({
            success: true,
            message: totalCount > 0
                ? 'Fetched user cart total count successfully.'
                : 'No cart items found for this user.',
            data: {
                user_id,
                email,
                totalCount,      // quantity sum
                cartItems        // full product info
            }
        });

    } catch (error) {
        console.error("cartTotalCount error:", error);
        return res.status(500).json({
            success: false,
            message: 'Failed to fetch cart total count.',
            cartTotalCount: []
        });
    }
};

// ⚙️  env
const { WA_PHONE_ID: PHONE_ID, WA_TOKEN: TOKEN } = process.env;

// Access Token : EAAZAI5J6SeXIBO44P5PDSQD5HWhK0ZCF1ZCvnwiKkCCbK1vYN3sivqxWFqKZCVTsAp2g30in6YMlHFC8gsGXx5VZCMEBEU11b0HK2DZB2yY6Dd6YGxXJhwZC3El0pKLdswAimZAPdeiHdXndnGR61dICh3DkuZBZCkQ9jEHAiarGZCkN4mbeWUEhdVPRbNZCbG6oOdhAbZCXyEB1uR1RCQ6UFSYXP07DEQxwK9YJiKRkZCEOZBV74CIvJQ3jPSZAsZALs68iZARZAQZD

// const WA_TOKEN = 1768996610406770;

/**
 * Send WhatsApp Interactive List containing every product with status:true
 * @param {string} to – customer’s WhatsApp number in E.164 format
 */
async function sendProductMenu(to) {
    try {
        /* 1 ─── Mongo → products  */
        const db = await connectToDatabase();
        const products = await db.collection('products')
            .find({ status: true })
            .project({               // thin projection = lighter payload
                product_id: 1,
                name: 1,
                price: 1,
                discount: 1,
                gst: 1,
                quantity: 1,
            })  `1` 
            .toArray();

        /* 2 ─── Transform → WhatsApp rows */
        const rows = products.map(p => {
            const discounted = Math.round(p.price - (p.price * p.discount) / 100);
            const withGst = discounted + Math.round((discounted * p.gst) / 100);
            const stockLabel = p.quantity > 0 ? `${p.quantity} in stock`
                : 'Out of stock';
            return {
                id: String(p.product_id),               // row identifier
                title: p.name.slice(0, 24),                // WA limit 24 chars
                description: `₹${withGst} | ${stockLabel}` // WA limit 72 chars
            };
        });

        /* 3 ─── POST → WhatsApp Cloud API */
        const url = `https://graph.facebook.com/v19.0/${PHONE_ID}/messages`;
        await axios.post(
            url,
            {
                messaging_product: 'whatsapp',
                to,
                type: 'interactive',
                interactive: {
                    type: 'list',
                    header: { type: 'text', text: '🛍️ Latest Products' },
                    body: { text: 'Tap an item to order' },
                    action: {
                        button: 'View items',
                        sections: [{ title: 'Catalog', rows }],
                    }
                }
            },
            { headers: { Authorization: `Bearer ${TOKEN}` } }
        );

        logger.info(`Sent product menu to ${to}`);
    } catch (err) {
        logger.error('sendProductMenu failed', err);
        throw err;                // let your route/controller decide response
    }
}

module.exports = {
    sendMessage, register, login, fetchAllProducts, cartAdd, fetchCartProducts, cartPageAdd, removeCartProduct, order, orderVerify,
    orderProductList, cartTotalCount, sendProductMenu,
};
