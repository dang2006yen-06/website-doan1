import { useState, useEffect } from 'react';
import { useStore } from '../store/useStore';
import { Link } from 'react-router-dom';

const ShopDetail = () => {
    const { addToCart } = useStore();
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        // Re-initialize Owl Carousel after component mount
        const $ = (window as any).$;
        if ($) {
            $(".vegetable-carousel").owlCarousel({
                autoplay: true,
                smartSpeed: 1500,
                center: false,
                dots: true,
                loop: true,
                margin: 25,
                nav: true,
                navText: [
                    '<i class="bi bi-arrow-left"></i>',
                    '<i class="bi bi-arrow-right"></i>'
                ],
                responsiveClass: true,
                responsive: {
                    0: { items: 1 },
                    576: { items: 1 },
                    768: { items: 2 },
                    992: { items: 3 },
                    1200: { items: 4 }
                }
            });
        }
    }, []);

    const product = {
        id: 501,
        name: 'Súp lơ',
        price: 3.35,
        img: 'single-item.jpg',
        category: 'Rau củ'
    };

    const handleQuantityChange = (val: number) => {
        if (val < 1) return;
        setQuantity(val);
    };

    return (
        <>
            {/* Single Page Header start */}
            <div className="container-fluid page-header py-5">
                <h1 className="text-center text-white display-6">Chi tiết sản phẩm</h1>
                <ol className="breadcrumb justify-content-center mb-0">
                    <li className="breadcrumb-item"><Link to="/">Trang chủ</Link></li>
                    <li className="breadcrumb-item"><a href="#">Trang</a></li>
                    <li className="breadcrumb-item active text-white">Chi tiết sản phẩm</li>
                </ol>
            </div>
            {/* Single Page Header End */}

            {/* Single Product Start */}
            <div className="container-fluid py-5 mt-5">
                <div className="container py-5">
                    <div className="row g-4 mb-5">
                        <div className="col-lg-8 col-xl-9">
                            <div className="row g-4">
                                <div className="col-lg-6">
                                    <div className="border rounded">
                                        <a href="#">
                                            <img src="/img/single-item.jpg" className="img-fluid rounded" alt="Image" />
                                        </a>
                                    </div>
                                </div>
                                <div className="col-lg-6">
                                    <h4 className="fw-bold mb-3">{product.name}</h4>
                                    <p className="mb-3">Danh mục: {product.category}</p>
                                    <h5 className="fw-bold mb-3">{product.price} $</h5>
                                    <div className="d-flex mb-4">
                                        <i className="fa fa-star text-secondary"></i>
                                        <i className="fa fa-star text-secondary"></i>
                                        <i className="fa fa-star text-secondary"></i>
                                        <i className="fa fa-star text-secondary"></i>
                                        <i className="fa fa-star"></i>
                                    </div>
                                    <p className="mb-4">Sản phẩm súp lơ tươi ngon, được thu hoạch trực tiếp từ trang trại hữu cơ, đảm bảo giữ trọn vẹn dưỡng chất và độ giòn ngọt tự nhiên.</p>
                                    <p className="mb-4">Chúng tôi cam kết không sử dụng thuốc bảo vệ thực vật hóa học, mang đến giải pháp thực phẩm an toàn nhất cho gia đình bạn.</p>
                                    <div className="input-group quantity mb-5" style={{ width: '100px' }}>
                                        <div className="input-group-btn">
                                            <button onClick={() => handleQuantityChange(quantity - 1)} className="btn btn-sm btn-minus rounded-circle bg-light border" >
                                                <i className="fa fa-minus"></i>
                                            </button>
                                        </div>
                                        <input type="text" className="form-control form-control-sm text-center border-0" value={quantity} readOnly />
                                        <div className="input-group-btn">
                                            <button onClick={() => handleQuantityChange(quantity + 1)} className="btn btn-sm btn-plus rounded-circle bg-light border">
                                                <i className="fa fa-plus"></i>
                                            </button>
                                        </div>
                                    </div>
                                    <button onClick={() => addToCart({ ...product, quantity })} className="btn border border-secondary rounded-pill px-4 py-2 mb-4 text-primary"><i className="fa fa-shopping-bag me-2 text-primary"></i> Thêm vào giỏ</button>
                                </div>
                                <div className="col-lg-12">
                                    <nav>
                                        <div className="nav nav-tabs mb-3">
                                            <button className="nav-link active border-white border-bottom-0" type="button" role="tab"
                                                id="nav-about-tab" data-bs-toggle="tab" data-bs-target="#nav-about"
                                                aria-controls="nav-about" aria-selected="true">Mô tả</button>
                                            <button className="nav-link border-white border-bottom-0" type="button" role="tab"
                                                id="nav-mission-tab" data-bs-toggle="tab" data-bs-target="#nav-mission"
                                                aria-controls="nav-mission" aria-selected="false">Đánh giá</button>
                                        </div>
                                    </nav>
                                    <div className="tab-content mb-5">
                                        <div className="tab-pane active" id="nav-about" role="tabpanel" aria-labelledby="nav-about-tab">
                                            <p>Sản phẩm của chúng tôi luôn đảm bảo độ tươi mới và chất lượng cao nhất. Chúng tôi tự hào mang đến những sản phẩm tốt nhất cho sức khỏe người tiêu dùng.</p>
                                            <p>Quy trình đóng gói và vận chuyển được kiểm soát nghiêm ngặt để đảm bảo sản phẩm không bị hư hại khi đến tay khách hàng.</p>
                                            <div className="px-2">
                                                <div className="row g-4">
                                                    <div className="col-6">
                                                        <div className="row bg-light align-items-center text-center justify-content-center py-2">
                                                            <div className="col-6">
                                                                <p className="mb-0">Trọng lượng</p>
                                                            </div>
                                                            <div className="col-6">
                                                                <p className="mb-0">1 kg</p>
                                                            </div>
                                                        </div>
                                                        <div className="row text-center align-items-center justify-content-center py-2">
                                                            <div className="col-6">
                                                                <p className="mb-0">Xuất xứ</p>
                                                            </div>
                                                            <div className="col-6">
                                                                <p className="mb-0">Nông trại Agro</p>
                                                            </div>
                                                        </div>
                                                        <div className="row bg-light text-center align-items-center justify-content-center py-2">
                                                            <div className="col-6">
                                                                <p className="mb-0">Chất lượng</p>
                                                            </div>
                                                            <div className="col-6">
                                                                <p className="mb-0">Hữu cơ</p>
                                                            </div>
                                                        </div>
                                                        <div className="row text-center align-items-center justify-content-center py-2">
                                                            <div className="col-6">
                                                                <p className="mb-0">Kiểm tra</p>
                                                            </div>
                                                            <div className="col-6">
                                                                <p className="mb-0">Sạch & An toàn</p>
                                                            </div>
                                                        </div>
                                                        <div className="row bg-light text-center align-items-center justify-content-center py-2">
                                                            <div className="col-6">
                                                                <p className="mb-0">Trọng lượng tối thiểu</p>
                                                            </div>
                                                            <div className="col-6">
                                                                <p className="mb-0">250 gr</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="tab-pane" id="nav-mission" role="tabpanel" aria-labelledby="nav-mission-tab">
                                            <div className="d-flex">
                                                <img src="/img/avatar.jpg" className="img-fluid rounded-circle p-3" style={{ width: '100px', height: '100px' }} alt="" />
                                                <div className="">
                                                    <p className="mb-2" style={{ fontSize: '14px' }}>April 12, 2024</p>
                                                    <div className="d-flex justify-content-between">
                                                        <h5>Jason Smith</h5>
                                                        <div className="d-flex mb-3">
                                                            <i className="fa fa-star text-secondary"></i>
                                                            <i className="fa fa-star text-secondary"></i>
                                                            <i className="fa fa-star text-secondary"></i>
                                                            <i className="fa fa-star text-secondary"></i>
                                                            <i className="fa fa-star"></i>
                                                        </div>
                                                    </div>
                                                    <p>Sản phẩm rất tươi và ngon. Tôi rất hài lòng với chất lượng dịch vụ của cửa hàng. Sẽ ủng hộ tiếp!</p>
                                                </div>
                                            </div>
                                            <div className="d-flex">
                                                <img src="/img/avatar.jpg" className="img-fluid rounded-circle p-3" style={{ width: '100px', height: '100px' }} alt="" />
                                                <div className="">
                                                    <p className="mb-2" style={{ fontSize: '14px' }}>April 12, 2024</p>
                                                    <div className="d-flex justify-content-between">
                                                        <h5>Sam Peters</h5>
                                                        <div className="d-flex mb-3">
                                                            <i className="fa fa-star text-secondary"></i>
                                                            <i className="fa fa-star text-secondary"></i>
                                                            <i className="fa fa-star text-secondary"></i>
                                                            <i className="fa fa-star"></i>
                                                            <i className="fa fa-star"></i>
                                                        </div>
                                                    </div>
                                                    <p className="text-dark">Giao hàng nhanh, đóng gói cẩn thận. Rau củ vẫn còn rất tươi khi nhận được. Rất đáng tiền!</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <form action="#">
                                    <h4 className="mb-5 fw-bold">Để lại bình luận</h4>
                                    <div className="row g-4">
                                        <div className="col-lg-6">
                                            <div className="border-bottom rounded">
                                                <input type="text" className="form-control border-0 me-4" placeholder="Tên của bạn *" />
                                            </div>
                                        </div>
                                        <div className="col-lg-6">
                                            <div className="border-bottom rounded">
                                                <input type="email" className="form-control border-0" placeholder="Email của bạn *" />
                                            </div>
                                        </div>
                                        <div className="col-lg-12">
                                            <div className="border-bottom rounded my-4">
                                                <textarea name="" id="" className="form-control border-0" cols={30} rows={8} placeholder="Đánh giá của bạn *" spellCheck="false"></textarea>
                                            </div>
                                        </div>
                                        <div className="col-lg-12">
                                            <div className="d-flex justify-content-between py-3 mb-5">
                                                <div className="d-flex align-items-center">
                                                    <p className="mb-0 me-3">Vui lòng đánh giá:</p>
                                                    <div className="d-flex align-items-center" style={{ fontSize: '12px' }}>
                                                        <i className="fa fa-star text-muted"></i>
                                                        <i className="fa fa-star"></i>
                                                        <i className="fa fa-star"></i>
                                                        <i className="fa fa-star"></i>
                                                        <i className="fa fa-star"></i>
                                                    </div>
                                                </div>
                                                <a href="#" className="btn border border-secondary text-primary rounded-pill px-4 py-3"> Gửi bình luận</a>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                        <div className="col-lg-4 col-xl-3">
                            <div className="row g-4 fruite">
                                <div className="col-lg-12">
                                    <div className="input-group w-100 mx-auto d-flex mb-4">
                                        <input type="search" className="form-control p-3" placeholder="Từ khóa" aria-describedby="search-icon-1" />
                                        <span id="search-icon-1" className="input-group-text p-3"><i className="fa fa-search"></i></span>
                                    </div>
                                    <div className="mb-4">
                                        <h4>Danh mục</h4>
                                        <ul className="list-unstyled fruite-categorie">
                                            <li>
                                                <div className="d-flex justify-content-between fruite-name">
                                                    <a href="#"><i className="fas fa-apple-alt me-2"></i>Táo</a>
                                                    <span>(3)</span>
                                                </div>
                                            </li>
                                            <li>
                                                <div className="d-flex justify-content-between fruite-name">
                                                    <a href="#"><i className="fas fa-apple-alt me-2"></i>Cam</a>
                                                    <span>(5)</span>
                                                </div>
                                            </li>
                                            <li>
                                                <div className="d-flex justify-content-between fruite-name">
                                                    <a href="#"><i className="fas fa-apple-alt me-2"></i>Dâu tây</a>
                                                    <span>(2)</span>
                                                </div>
                                            </li>
                                            <li>
                                                <div className="d-flex justify-content-between fruite-name">
                                                    <a href="#"><i className="fas fa-apple-alt me-2"></i>Chuối</a>
                                                    <span>(8)</span>
                                                </div>
                                            </li>
                                            <li>
                                                <div className="d-flex justify-content-between fruite-name">
                                                    <a href="#"><i className="fas fa-apple-alt me-2"></i>Bí ngô</a>
                                                    <span>(5)</span>
                                                </div>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="col-lg-12">
                                    <h4 className="mb-4">Sản phẩm nổi bật</h4>
                                    {[
                                        { img: 'featur-1.jpg', name: 'Chuối tươi' },
                                        { img: 'featur-2.jpg', name: 'Chuối tươi' },
                                        { img: 'featur-3.jpg', name: 'Chuối tươi' },
                                        { img: 'vegetable-item-4.jpg', name: 'Chuối tươi' },
                                        { img: 'vegetable-item-5.jpg', name: 'Chuối tươi' },
                                        { img: 'vegetable-item-6.jpg', name: 'Chuối tươi' }
                                    ].map((item, index) => (
                                        <div className="d-flex align-items-center justify-content-start mb-4" key={index}>
                                            <div className="rounded me-4" style={{ width: '100px', height: '100px' }}>
                                                <img src={`/img/${item.img}`} className="img-fluid rounded" style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="Image" />
                                            </div>
                                            <div>
                                                <h6 className="mb-2">{item.name}</h6>
                                                <div className="d-flex mb-2">
                                                    <i className="fa fa-star text-secondary"></i>
                                                    <i className="fa fa-star text-secondary"></i>
                                                    <i className="fa fa-star text-secondary"></i>
                                                    <i className="fa fa-star text-secondary"></i>
                                                    <i className="fa fa-star"></i>
                                                </div>
                                                <div className="d-flex mb-2">
                                                    <h5 className="fw-bold me-2">2.99 $</h5>
                                                    <h5 className="text-danger text-decoration-line-through">4.11 $</h5>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                    <div className="d-flex justify-content-center my-4">
                                        <a href="#" className="btn border border-secondary px-4 py-3 rounded-pill text-primary w-100">Xem thêm</a>
                                    </div>
                                </div>
                                <div className="col-lg-12">
                                    <div className="position-relative">
                                        <img src="/img/banner-fruits.jpg" className="img-fluid w-100 rounded" alt="" />
                                        <div className="position-absolute" style={{ top: '50%', right: '10px', transform: 'translateY(-50%)' }}>
                                            <h3 className="text-secondary fw-bold">Trái cây <br /> Tươi sạch <br /> Biểu ngữ</h3>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <h1 className="fw-bold mb-0">Sản phẩm liên quan</h1>
                    <div className="vesitable">
                        <div className="owl-carousel vegetable-carousel justify-content-center">
                            {[
                                { id: 601, name: 'Ngò tây', price: 4.99, img: 'vegetable-item-1.jpg' },
                                { id: 602, name: 'Ngò tây', price: 4.99, img: 'vegetable-item-3.png' },
                                { id: 603, name: 'Ngò tây', price: 4.99, img: 'vegetable-item-4.jpg' },
                                { id: 604, name: 'Ngò tây', price: 4.99, img: 'vegetable-item-5.jpg' },
                                { id: 605, name: 'Ngò tây', price: 4.99, img: 'vegetable-item-6.jpg' },
                                { id: 606, name: 'Ngò tây', price: 4.99, img: 'vegetable-item-6.jpg' },
                                { id: 607, name: 'Ngò tây', price: 4.99, img: 'vegetable-item-5.jpg' }
                            ].map((item, index) => (
                                <div className="border border-primary rounded position-relative vesitable-item" key={index}>
                                    <div className="vesitable-img">
                                        <img src={`/img/${item.img}`} className="img-fluid w-100 rounded-top" alt={item.name} />
                                    </div>
                                    <div className="text-white bg-primary px-3 py-1 rounded position-absolute" style={{ top: '10px', right: '10px' }}>Rau củ</div>
                                    <div className="p-4 pb-0 rounded-bottom">
                                        <h4>{item.name}</h4>
                                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod te incididunt</p>
                                        <div className="d-flex justify-content-between flex-lg-wrap">
                                            <p className="text-dark fs-5 fw-bold">${item.price} / kg</p>
                                            <button onClick={() => addToCart(item)} className="btn border border-secondary rounded-pill px-3 py-1 mb-4 text-primary"><i className="fa fa-shopping-bag me-2 text-primary"></i> Thêm vào giỏ</button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            {/* Single Product End */}
        </>
    )
}

export default ShopDetail
