import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../store/useStore';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useStore();
    

    const shipping = 3.00;

    const initialMockItems = [
        { id: 999, name: 'Súp lơ tươi', price: 2.99, img: 'vegetable-item-2.jpg', quantity: 1 },
        { id: 998, name: 'Khoai tây', price: 2.99, img: 'vegetable-item-5.jpg', quantity: 1 },
        { id: 997, name: 'Chuối lớn', price: 2.99, img: 'vegetable-item-3.png', quantity: 1 }
    ];
    const [mockItems, setMockItems] = useState(initialMockItems);

    const [coupon, setCoupon] = useState('');
    const [discount, setDiscount] = useState(0);
    const [couponMsg, setCouponMsg] = useState({ text: '', type: '' });

    const displayItems = cartItems.length > 0 ? cartItems : mockItems;
    const displaySubtotal = cartItems.length > 0 
        ? getCartTotal() 
        : mockItems.reduce((total, item) => total + item.price * item.quantity, 0);

    const handleApplyCoupon = () => {
        const code = coupon.toUpperCase().trim();
        if (code === 'FRUIT10') {
            const amount = displaySubtotal * 0.1;
            setDiscount(amount);
            setCouponMsg({ text: 'Áp dụng mã giảm giá 10% thành công!', type: 'success' });
        } else if (code === 'WELCOME5') {
            setDiscount(5);
            setCouponMsg({ text: 'Áp dụng mã giảm giá $5 thành công!', type: 'success' });
        } else {
            setDiscount(0);
            setCouponMsg({ text: 'Mã giảm giá không hợp lệ!', type: 'danger' });
        }
    };

    const displayTotal = displaySubtotal + shipping - discount;

    const handleUpdateQuantity = (id: number, newQuantity: number) => {
        if (newQuantity < 1) return;
        if (cartItems.length > 0) {
            updateQuantity(id, newQuantity);
        } else {
            setMockItems(prev => prev.map(item => item.id === id ? { ...item, quantity: newQuantity } : item));
        }
        // Reset discount if subtotal changes to avoid issues, or recalculate if percentage
        setDiscount(0);
        setCouponMsg({ text: '', type: '' });
    };
    
    const handleRemove = (id: number) => {
        if (cartItems.length > 0) {
            removeFromCart(id);
        } else {
             setMockItems(prev => prev.filter(item => item.id !== id));
        }
        setDiscount(0);
        setCouponMsg({ text: '', type: '' });
    };

    return (
        <>
            {/* Single Page Header start */}
            <div className="container-fluid page-header py-5">
                <h1 className="text-center text-white display-6">Giỏ hàng</h1>
                <ol className="breadcrumb justify-content-center mb-0">
                    <li className="breadcrumb-item"><Link to="/">Trang chủ</Link></li>
                    <li className="breadcrumb-item"><a href="#">Trang</a></li>
                    <li className="breadcrumb-item active text-white">Giỏ hàng</li>
                </ol>
            </div>
            {/* Single Page Header End */}

            {/* Cart Page Start */}
            <div className="container-fluid py-5">
                <div className="container py-5">
                        <div className="table-responsive">
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th scope="col">Sản phẩm</th>
                                        <th scope="col">Tên</th>
                                        <th scope="col">Giá</th>
                                        <th scope="col">Số lượng</th>
                                        <th scope="col">Tổng cộng</th>
                                        <th scope="col">Thao tác</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {displayItems.map((item) => (
                                        <tr key={item.id}>
                                            <th scope="row">
                                                <div className="d-flex align-items-center">
                                                    <img src={`/img/${item.img}`} className="img-fluid me-5 rounded-circle" style={{ width: '80px', height: '80px' }} alt={item.name} />
                                                </div>
                                            </th>
                                            <td>
                                                <p className="mb-0 mt-4">{item.name}</p>
                                            </td>
                                            <td>
                                                <p className="mb-0 mt-4">${item.price.toFixed(2)}</p>
                                            </td>
                                            <td>
                                                <div className="d-flex align-items-center mt-4" style={{ width: '130px' }}>
                                                    <button onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)} className="btn btn-sm btn-minus rounded-circle bg-light border flex-shrink-0" >
                                                        <i className="fa fa-minus"></i>
                                                    </button>
                                                    <input type="text" className="form-control form-control-sm text-center border-0 bg-transparent mx-2" style={{ maxWidth: '40px' }} value={item.quantity} readOnly />
                                                    <button onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)} className="btn btn-sm btn-plus rounded-circle bg-light border flex-shrink-0">
                                                        <i className="fa fa-plus"></i>
                                                    </button>
                                                </div>
                                            </td>
                                            <td>
                                                <p className="mb-0 mt-4">${(item.price * item.quantity).toFixed(2)}</p>
                                            </td>
                                            <td>
                                                <button onClick={() => handleRemove(item.id)} className="btn btn-md rounded-circle bg-light border mt-4" >
                                                    <i className="fa fa-times text-danger"></i>
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div className="mt-5 d-flex align-items-center flex-wrap">
                            <div className="position-relative">
                                <input type="text" value={coupon} onChange={(e) => setCoupon(e.target.value)} className="border-0 border-bottom rounded me-5 py-3 mb-4" placeholder="Mã giảm giá" />
                                {couponMsg.text && (
                                    <div className={`position-absolute text-${couponMsg.type} small`} style={{ bottom: '15px' }}>{couponMsg.text}</div>
                                )}
                            </div>
                            <button onClick={handleApplyCoupon} className="btn border-secondary rounded-pill px-4 py-3 text-primary mb-4" type="button">Áp dụng</button>
                        </div>
                        <div className="row g-4 justify-content-end">
                            <div className="col-8"></div>
                            <div className="col-sm-8 col-md-7 col-lg-6 col-xl-4">
                                <div className="bg-light rounded">
                                    <div className="p-4">
                                        <h1 className="display-6 mb-4">Tổng tiền <span className="fw-normal">giỏ hàng</span></h1>
                                        <div className="d-flex justify-content-between mb-4">
                                            <h5 className="mb-0 me-4">Tạm tính:</h5>
                                            <p className="mb-0">${displaySubtotal.toFixed(2)}</p>
                                        </div>
                                        <div className="d-flex justify-content-between mb-4">
                                            <h5 className="mb-0 me-4">Giao hàng</h5>
                                            <div className="">
                                                <p className="mb-0">Đồng giá: ${shipping.toFixed(2)}</p>
                                            </div>
                                        </div>
                                        {discount > 0 && (
                                            <div className="d-flex justify-content-between mb-4">
                                                <h5 className="mb-0 me-4 text-success">Giảm giá:</h5>
                                                <p className="mb-0 text-success">-${discount.toFixed(2)}</p>
                                            </div>
                                        )}
                                        <p className="mb-0 text-end">Giao hàng toàn quốc.</p>
                                    </div>
                                    <div className="py-4 mb-4 border-top border-bottom d-flex justify-content-between">
                                        <h5 className="mb-0 ps-4 me-4">Tổng cộng</h5>
                                        <p className="mb-0 pe-4">${Math.max(0, displayTotal).toFixed(2)}</p>
                                    </div>
                                    <Link to="/checkout" className="btn border-secondary rounded-pill px-4 py-3 text-primary text-uppercase mb-4 ms-4">Tiến hành thanh toán</Link>
                                </div>
                            </div>
                        </div>
                    

                </div>
            </div>
            {/* Cart Page End */}
        </>
    )
}

export default Cart
