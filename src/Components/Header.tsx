import { Link, useLocation } from 'react-router-dom'
import { useStore } from '../store/useStore'

const Header = () => {
    const location = useLocation();
    const pathname = location.pathname;
    const { getCartCount } = useStore();

    return (
        <>
            {/* Navbar start */}
            <div className="container-fluid fixed-top">
                <div className="container topbar bg-primary d-none d-lg-block">
                    <div className="d-flex justify-content-between">
                        <div className="top-info ps-2">
                            <small className="me-3"><i className="fas fa-map-marker-alt me-2 text-secondary"></i> <a href="#" className="text-white">3XX7+5CV, Nút giao cầu vượt, Đại Đình, Từ Sơn, Bắc Ninh, Việt Nam</a></small>
                            <small className="me-3"><i className="fas fa-envelope me-2 text-secondary"></i><a href="http://www.lic.edu.vn/" className="text-white">http://www.lic.edu.vn/</a></small>
                        </div>
                        <div className="top-link pe-2">
                            <a href="#" className="text-white"><small className="text-white mx-2">Chính sách bảo mật</small>/</a>
                            <a href="#" className="text-white"><small className="text-white mx-2">Điều khoản sử dụng</small>/</a>
                            <a href="#" className="text-white"><small className="text-white ms-2">Bán hàng & Hoàn tiền</small></a>
                        </div>
                    </div>
                </div>
                <div className="container px-0">
                    <nav className="navbar navbar-light bg-white navbar-expand-xl">
                        <Link to="/" className="navbar-brand"><h1 className="text-primary display-6">Fruitables</h1></Link>
                        <button className="navbar-toggler py-2 px-3" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse">
                            <span className="fa fa-bars text-primary"></span>
                        </button>
                        <div className="collapse navbar-collapse bg-white" id="navbarCollapse">
                            <div className="navbar-nav mx-auto">
                                <Link to="/" className={`nav-item nav-link ${pathname === '/' ? 'active' : ''}`}>Trang chủ</Link>
                                <Link to="/shop" className={`nav-item nav-link ${pathname === '/shop' ? 'active' : ''}`}>Cửa hàng</Link>
                                <Link to="/shop-detail" className={`nav-item nav-link ${pathname === '/shop-detail' ? 'active' : ''}`}>Chi tiết sản phẩm</Link>
                                <div className="nav-item dropdown">
                                    <a href="#" className={`nav-link dropdown-toggle ${['/cart', '/checkout', '/testimonial', '/404'].includes(pathname) ? 'active' : ''}`} data-bs-toggle="dropdown">Trang</a>
                                    <div className="dropdown-menu m-0 bg-secondary rounded-0">
                                        <Link to="/cart" className={`dropdown-item ${pathname === '/cart' ? 'active' : ''}`}>Giỏ hàng</Link>
                                        <Link to="/checkout" className={`dropdown-item ${pathname === '/checkout' ? 'active' : ''}`}>Thanh toán</Link>
                                        <Link to="/testimonial" className={`dropdown-item ${pathname === '/testimonial' ? 'active' : ''}`}>Đánh giá</Link>
                                        <Link to="/404" className={`dropdown-item ${pathname === '/404' ? 'active' : ''}`}>Trang 404</Link>
                                    </div>
                                </div>
                                <Link to="/contact" className={`nav-item nav-link ${pathname === '/contact' ? 'active' : ''}`}>Liên hệ</Link>
                            </div>
                            <div className="d-flex m-3 me-0">
                                <button className="btn-search btn border border-secondary btn-md-square rounded-circle bg-white me-4" data-bs-toggle="modal" data-bs-target="#searchModal"><i className="fas fa-search text-primary"></i></button>
                                <Link to="/cart" className="position-relative me-4 my-auto">
                                    <i className="fa fa-shopping-bag fa-2x"></i>
                                    <span className="position-absolute bg-secondary rounded-circle d-flex align-items-center justify-content-center text-dark px-1" style={{ top: '-5px', left: '15px', height: '20px', minWidth: '20px' }}>{getCartCount()}</span>
                                </Link>
                                <a href="#" className="my-auto">
                                    <i className="fas fa-user fa-2x"></i>
                                </a>
                            </div>
                        </div>
                    </nav>
                </div>
            </div>
            {/* Navbar End */}

            {/* Modal Search Start */}
            <div className="modal fade" id="searchModal" tabIndex={-1} aria-labelledby="exampleModalLabel" aria-hidden="true">
                <div className="modal-dialog modal-fullscreen">
                    <div className="modal-content rounded-0">
                        <div className="modal-header">
                            <h5 className="modal-title" id="exampleModalLabel">Tìm kiếm theo từ khóa</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body d-flex align-items-center">
                            <div className="input-group w-75 mx-auto d-flex">
                                <input type="search" className="form-control p-3" placeholder="Từ khóa" aria-describedby="search-icon-1" />
                                <span id="search-icon-1" className="input-group-text p-3"><i className="fa fa-search"></i></span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Modal Search End */}
        </>
    )
}

export default Header
