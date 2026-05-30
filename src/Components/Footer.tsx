import { Link } from 'react-router-dom'

const Footer = () => {
    return (
        <>
            {/* Footer Start */}
            <div className="container-fluid bg-dark text-white-50 footer pt-5 mt-5">
                <div className="container py-5">
                    <div className="pb-4 mb-4" style={{ borderBottom: '1px solid rgba(226, 175, 24, 0.5)' }}>
                        <div className="row g-4">
                             <div className="col-lg-3">
                                <Link to="/">
                                    <h1 className="text-primary mb-0">Fruitables</h1>
                                    <p className="text-secondary mb-0">Sản phẩm tươi sạch</p>
                                </Link>
                            </div>
                            <div className="col-lg-6">
                                <div className="position-relative mx-auto">
                                    <input className="form-control border-0 w-100 py-3 px-4 rounded-pill" type="email" placeholder="Email của bạn" />
                                    <button type="submit" className="btn btn-primary border-0 border-secondary py-3 px-4 position-absolute rounded-pill text-white" style={{ top: 0, right: 0 }}>Đăng ký ngay</button>
                                </div>
                            </div>
                            <div className="col-lg-3">
                                <div className="d-flex justify-content-end pt-3">
                                    <a className="btn  btn-outline-secondary me-2 btn-md-square rounded-circle" href=""><i className="fab fa-twitter"></i></a>
                                    <a className="btn btn-outline-secondary me-2 btn-md-square rounded-circle" href=""><i className="fab fa-facebook-f"></i></a>
                                    <a className="btn btn-outline-secondary me-2 btn-md-square rounded-circle" href=""><i className="fab fa-youtube"></i></a>
                                    <a className="btn btn-outline-secondary btn-md-square rounded-circle" href=""><i className="fab fa-linkedin-in"></i></a>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row g-5">
                        <div className="col-lg-3 col-md-6">
                            <div className="footer-item">
                                <h4 className="text-light mb-3">Tại sao mọi người thích chúng tôi!</h4>
                                <p className="mb-4">Chúng tôi cung cấp những sản phẩm nông sản tươi sạch nhất, được chọn lọc kỹ càng từ các nông trại uy tín nhất hiện nay.</p>
                                <a href="" className="btn border-secondary py-2 px-4 rounded-pill text-primary">Đọc thêm</a>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6">
                            <div className="d-flex flex-column text-start footer-item">
                                <h4 className="text-light mb-3">Thông tin cửa hàng</h4>
                                <a className="btn-link" href="">Về chúng tôi</a>
                                <Link className="btn-link" to="/contact">Liên hệ chúng tôi</Link>
                                <a className="btn-link" href="">Chính sách bảo mật</a>
                                <a className="btn-link" href="">Điều khoản & Điều kiện</a>
                                <a className="btn-link" href="">Chính sách đổi trả</a>
                                <a className="btn-link" href="">Câu hỏi thường gặp & Trợ giúp</a>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6">
                            <div className="d-flex flex-column text-start footer-item">
                                <h4 className="text-light mb-3">Tài khoản</h4>
                                <a className="btn-link" href="">Tài khoản của tôi</a>
                                <Link className="btn-link" to="/shop-detail">Chi tiết cửa hàng</Link>
                                <Link className="btn-link" to="/cart">Giỏ hàng</Link>
                                <a className="btn-link" href="">Danh sách yêu thích</a>
                                <a className="btn-link" href="">Lịch sử đơn hàng</a>
                                <a className="btn-link" href="">Đơn hàng quốc tế</a>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6">
                            <div className="footer-item">
                                <h4 className="text-light mb-3">Liên hệ</h4>
                                <p>Địa chỉ: 3XX7+5CV, Nút giao cầu vượt, Đại Đình, Từ Sơn, Bắc Ninh, Việt Nam</p>
                                <p>Email: <a href="http://www.lic.edu.vn/" className="text-white-50">http://www.lic.edu.vn/</a></p>
                                <p>Điện thoại: +0123 4567 8910</p>
                                <p>Thanh toán được chấp nhận</p>
                                <img src="/img/payment.png" className="img-fluid" alt="" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Footer End */}

            {/* Copyright Start */}
            <div className="container-fluid copyright bg-dark py-4">
                <div className="container">
                    <div className="row">
                        <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
                            <span className="text-light"><Link to="/"><i className="fas fa-copyright text-light me-2"></i>Tên trang web của bạn</Link>, Đã đăng ký bản quyền.</span>
                        </div>
                        <div className="col-md-6 my-auto text-center text-md-end text-white">
                            Thiết kế bởi <a className="border-bottom" href="https://htmlcodex.com">HTML Codex</a> Phân phối bởi <a className="border-bottom" href="https://themewagon.com">ThemeWagon</a>
                        </div>
                    </div>
                </div>
            </div>
            {/* Copyright End */}

            {/* Back to Top */}
            <a href="#" className="btn btn-primary border-3 border-primary rounded-circle back-to-top"><i className="fa fa-arrow-up"></i></a>
        </>
    )
}

export default Footer
