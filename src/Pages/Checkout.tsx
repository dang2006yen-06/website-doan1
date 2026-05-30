import { useStore } from '../store/useStore';
import { Link } from 'react-router-dom';
import { useState } from 'react';

const Checkout = () => {
    const { cartItems, getCartTotal, bookingInfo, setBookingInfo, validateBooking, clearCart } = useStore();
    const [errors, setErrors] = useState<string[]>([]);
    const [success, setSuccess] = useState(false);
    
    const shipping = 15.00; 

    const dummyItems = [
        { id: 999, name: 'Awesome Brocoli', price: 69.00, img: 'vegetable-item-2.jpg', quantity: 2 },
        { id: 998, name: 'Potatoes', price: 69.00, img: 'vegetable-item-5.jpg', quantity: 2 },
        { id: 997, name: 'Big Banana', price: 69.00, img: 'vegetable-item-3.png', quantity: 2 }
    ];
    
    const hasItems = cartItems.length > 0;
    const displayItems = hasItems ? cartItems : dummyItems;
    const displaySubtotal = hasItems ? getCartTotal() : 414.00;
    const displayTotal = hasItems ? (getCartTotal() + shipping) : 135.00;

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setBookingInfo({ [name]: value });
    };

    const handlePlaceOrder = () => {
        const result = validateBooking();
        if (!result.isValid) {
            setErrors(result.errors);
            setSuccess(false);
            window.scrollTo(0, 0);
        } else {
            setErrors([]);
            setSuccess(true);
            if (hasItems) clearCart();
            window.scrollTo(0, 0);
        }
    };

    if (success) {
        return (
            <>
                <div className="container-fluid page-header py-5">
                    <h1 className="text-center text-white display-6">Hoàn tất</h1>
                    <ol className="breadcrumb justify-content-center mb-0">
                        <li className="breadcrumb-item"><Link to="/">Trang chủ</Link></li>
                        <li className="breadcrumb-item active text-white">Thành công</li>
                    </ol>
                </div>
                <div className="container-fluid py-5 mt-5">
                    <div className="container py-5 text-center">
                        <div className="row justify-content-center">
                            <div className="col-lg-6">
                                <i className="fas fa-check-circle display-1 text-primary mb-4"></i>
                                <h1 className="display-4 fw-bold mb-3">Đặt hàng thành công!</h1>
                                <h4 className="mb-4 text-secondary">Cảm ơn bạn, {bookingInfo.firstName} {bookingInfo.lastName}!</h4>
                                <p className="mb-5 fs-5">Đơn hàng của bạn đã được tiếp nhận và đang trong quá trình xử lý. Chúng tôi sẽ sớm liên hệ với bạn qua email <strong>{bookingInfo.email}</strong>.</p>
                                <div className="d-flex justify-content-center gap-3">
                                    <Link to="/" className="btn border-secondary rounded-pill py-3 px-5 text-primary text-uppercase">Quay lại trang chủ</Link>
                                    <Link to="/shop" className="btn btn-primary border-secondary rounded-pill py-3 px-5 text-white text-uppercase">Tiếp tục mua sắm</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </>
        );
    }

    return (
        <>
            <div className="container-fluid page-header py-5">
                <h1 className="text-center text-white display-6">Thanh toán</h1>
                <ol className="breadcrumb justify-content-center mb-0">
                    <li className="breadcrumb-item"><Link to="/">Trang chủ</Link></li>
                    <li className="breadcrumb-item"><a href="#">Trang</a></li>
                    <li className="breadcrumb-item active text-white">Thanh toán</li>
                </ol>
            </div>

            <div className="container-fluid py-5">
                <div className="container py-5">
                    <h1 className="mb-4">Chi tiết thanh toán</h1>
                    
                    {errors.length > 0 && (
                        <div className="alert alert-danger">
                            <ul className="mb-0">
                                {errors.map((err, i) => <li key={i}>{err}</li>)}
                            </ul>
                        </div>
                    )}
                    
                    <form>
                        <div className="row g-5">
                            <div className="col-md-12 col-lg-6 col-xl-7">
                                <div className="row">
                                    <div className="col-md-12 col-lg-6">
                                        <div className="form-item w-100">
                                            <label className="form-label my-3">Tên<sup>*</sup></label>
                                            <input type="text" name="firstName" value={bookingInfo.firstName} onChange={handleInputChange} className="form-control" />
                                        </div>
                                    </div>
                                    <div className="col-md-12 col-lg-6">
                                        <div className="form-item w-100">
                                            <label className="form-label my-3">Họ<sup>*</sup></label>
                                            <input type="text" name="lastName" value={bookingInfo.lastName} onChange={handleInputChange} className="form-control" />
                                        </div>
                                    </div>
                                </div>

                                <div className="form-item">
                                    <label className="form-label my-3">Địa chỉ <sup>*</sup></label>
                                    <input type="text" name="address" value={bookingInfo.address} onChange={handleInputChange} className="form-control" placeholder="Số nhà, tên đường" />
                                </div>
                                <div className="form-item">
                                    <label className="form-label my-3">Thành phố<sup>*</sup></label>
                                    <input type="text" name="city" value={bookingInfo.city} onChange={handleInputChange} className="form-control" />
                                </div>
                                <div className="form-item">
                                    <label className="form-label my-3">Quốc gia<sup>*</sup></label>
                                    <input type="text" name="country" value={bookingInfo.country} onChange={handleInputChange} className="form-control" />
                                </div>

                                <div className="form-item">
                                    <label className="form-label my-3">Điện thoại<sup>*</sup></label>
                                    <input type="tel" name="mobile" value={bookingInfo.mobile} onChange={handleInputChange} className="form-control" placeholder="0123456789" />
                                </div>
                                <div className="form-item">
                                    <label className="form-label my-3">Địa chỉ Email<sup>*</sup></label>
                                    <input type="email" name="email" value={bookingInfo.email} onChange={handleInputChange} className="form-control" placeholder="example@gmail.com" />
                                </div>
                                <div className="form-item mt-4">
                                    <textarea name="notes" value={bookingInfo.notes} onChange={handleInputChange} className="form-control" spellCheck="false" cols={30} rows={11} placeholder="Ghi chú đơn hàng (Tùy chọn)"></textarea>
                                </div>
                            </div>
                            <div className="col-md-12 col-lg-6 col-xl-5">
                                <div className="table-responsive">
                                    <table className="table">
                                        <thead>
                                            <tr>
                                                <th scope="col">Sản phẩm</th>
                                                <th scope="col">Tên</th>
                                                <th scope="col">Giá</th>
                                                <th scope="col">Số lượng</th>
                                                <th scope="col">Tổng cộng</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {displayItems.map((item) => (
                                                <tr key={item.id}>
                                                    <th scope="row">
                                                        <div className="d-flex align-items-center mt-2">
                                                            <img src={`/img/${item.img}`} className="img-fluid rounded-circle" style={{ width: '90px', height: '90px' }} alt={item.name} />
                                                        </div>
                                                    </th>
                                                    <td className="py-5">{item.name}</td>
                                                    <td className="py-5">${item.price.toFixed(2)}</td>
                                                    <td className="py-5">{item.quantity}</td>
                                                    <td className="py-5">${(item.price * item.quantity).toFixed(2)}</td>
                                                </tr>
                                            ))}
                                            <tr>
                                                <th scope="row">
                                                    <p className="mb-0 text-dark py-3">Tạm tính</p>
                                                </th>
                                                <td colSpan={4} className="py-4">
                                                    <div className="py-3 border-bottom border-top text-end">
                                                        <p className="mb-0 text-dark">${displaySubtotal.toFixed(2)}</p>
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr>
                                                <th scope="row">
                                                    <p className="mb-0 text-dark py-4">Giao hàng</p>
                                                </th>
                                                <td colSpan={4} className="py-4">
                                                    <div className="d-flex justify-content-end pt-4">
                                                        <div className="d-flex flex-column text-end">
                                                            <p className="mb-1">Đồng giá: $15.00</p>
                                                            <p className="text-muted small">Giao hàng tiêu chuẩn</p>
                                                        </div>
                                                    </div>
                                                </td>
                                            </tr>
                                            <tr>
                                                <th scope="row">
                                                    <p className="mb-0 text-dark text-uppercase py-3">TOTAL</p>
                                                </th>
                                                <td colSpan={4} className="py-4">
                                                    <div className="py-3 border-bottom border-top text-end">
                                                        <p className="mb-0 text-dark">${displayTotal.toFixed(2)}</p>
                                                    </div>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                                <div className="row g-4 text-center align-items-center justify-content-center border-bottom py-3">
                                    <div className="col-12">
                                        <div className="form-check text-start my-3">
                                            <input type="checkbox" className="form-check-input bg-primary border-0" id="Transfer-1" defaultChecked />
                                            <label className="form-check-label" htmlFor="Transfer-1">Chuyển khoản trực tiếp</label>
                                        </div>
                                        <p className="text-start text-dark">Thực hiện thanh toán trực tiếp vào tài khoản ngân hàng của chúng tôi. Vui lòng sử dụng Mã Đơn Hàng của bạn làm nội dung thanh toán. Đơn hàng của bạn sẽ không được vận chuyển cho đến khi tiền được ghi có vào tài khoản của chúng tôi.</p>
                                    </div>
                                </div>
                                <div className="row g-4 text-center align-items-center justify-content-center pt-4">
                                    <button type="button" onClick={handlePlaceOrder} className="btn border-secondary py-3 px-4 text-uppercase w-100 text-primary">Đặt hàng</button>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}

export default Checkout

