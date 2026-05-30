import { useEffect, useState } from 'react';
import { useStore } from '../store/useStore';
import { serviceFeatures, serviceBanners } from '../data/mockData';

const Home = () => {
    const { addToCart } = useStore();

    const [activeTab, setActiveTab] = useState('All');

    useEffect(() => {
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

            $(".testimonial-carousel").owlCarousel({
                autoplay: true,
                smartSpeed: 2000,
                center: false,
                dots: true,
                loop: true,
                margin: 25,
                nav : true,
                navText : [
                    '<i class="bi bi-arrow-left"></i>',
                    '<i class="bi bi-arrow-right"></i>'
                ],
                responsiveClass: true,
                responsive: {
                    0:{ items:1 },
                    576:{ items:1 },
                    768:{ items:1 },
                    992:{ items:2 },
                    1200:{ items:2 }
                }
            });
        }
    }, []);
    
    const organicProducts = [
        { id: 101, name: 'Nho', price: 4.99, img: 'best-product-5.jpg', category: 'Rau củ' },
        { id: 107, name: 'Nho', price: 4.99, img: 'best-product-5.jpg', category: 'Bánh mì' },
        { id: 102, name: 'Mâm xôi', price: 4.99, img: 'best-product-2.jpg', category: 'Rau củ' },
        { id: 108, name: 'Mơ', price: 4.99, img: 'best-product-4.jpg', category: 'Bánh mì' },
        { id: 103, name: 'Cam', price: 4.99, img: 'best-product-1.jpg', category: 'Trái cây' },
        { id: 112, name: 'Chuối', price: 4.99, img: 'best-product-3.jpg', category: 'Thịt' },
        { id: 110, name: 'Mâm xôi', price: 4.99, img: 'best-product-2.jpg', category: 'Thịt' },
        { id: 113, name: 'Nho', price: 4.99, img: 'best-product-5.jpg', category: 'Rau củ' },
        { id: 111, name: 'Táo', price: 4.99, img: 'best-product-6.jpg', category: 'Trái cây' }
    ];
    
    const filteredProducts = activeTab === 'All' 
        ? organicProducts.filter(p => p.img !== 'best-product-6.jpg') 
        : activeTab === 'Rau củ' 
            ? organicProducts.filter(p => p.category === activeTab && p.id !== 113)
            : organicProducts.filter(p => p.category === activeTab);

    const vegetableProducts = [
        { id: 201, name: 'Cà chua', price: 4.99, img: 'vegetable-item-1.jpg', category: 'Rau củ' },
        { id: 202, name: 'Bông cải xanh', price: 4.99, img: 'vegetable-item-2.jpg', category: 'Rau củ' },
        { id: 203, name: 'Chuối', price: 4.99, img: 'vegetable-item-3.png', category: 'Trái cây' },
        { id: 204, name: 'Ớt chuông', price: 4.99, img: 'vegetable-item-4.jpg', category: 'Rau củ' },
        { id: 205, name: 'Khoai tây', price: 4.99, img: 'vegetable-item-5.jpg', category: 'Rau củ' },
        { id: 206, name: 'Ngò tây', price: 4.99, img: 'vegetable-item-6.jpg', category: 'Rau củ' }
    ];

    const bestsellerProducts = [
        { id: 301, name: 'Cam', price: 3.12, img: 'best-product-1.jpg' },
        { id: 302, name: 'Mâm xôi', price: 3.12, img: 'best-product-2.jpg' },
        { id: 303, name: 'Chuối', price: 3.12, img: 'best-product-3.jpg' },
        { id: 304, name: 'Mơ', price: 3.12, img: 'best-product-4.jpg' },
        { id: 305, name: 'Nho', price: 3.12, img: 'best-product-5.jpg' },
        { id: 306, name: 'Táo', price: 3.12, img: 'best-product-6.jpg' },
        { id: 307, name: 'Cam', price: 3.12, img: 'best-product-1.jpg' },
        { id: 308, name: 'Mâm xôi', price: 3.12, img: 'best-product-2.jpg' },
        { id: 309, name: 'Chuối', price: 3.12, img: 'best-product-3.jpg' },
        { id: 310, name: 'Mơ', price: 3.12, img: 'best-product-4.jpg' }
    ];



    return (
        <>
            {/* Hero Start */}
            <div className="container-fluid py-5 mb-5 hero-header">
                <div className="container py-5">
                    <div className="row g-5 align-items-center">
                        <div className="col-md-12 col-lg-7">
                            <h4 className="mb-3 text-secondary">Thực phẩm hữu cơ 100%</h4>
                            <h1 className="mb-5 display-3 text-primary">Rau củ & Trái cây Hữu cơ Tươi sạch</h1>
                            <div className="position-relative mx-auto">
                                <input className="form-control border-2 border-secondary w-75 py-3 px-4 rounded-pill" type="text" placeholder="Tìm kiếm" />
                                <button type="submit" className="btn btn-primary border-2 border-secondary py-3 px-4 position-absolute rounded-pill text-white h-100" style={{ top: 0, right: '25%' }}>Gửi ngay</button>
                            </div>
                        </div>
                        <div className="col-md-12 col-lg-5">
                            <div id="carouselId" className="carousel slide position-relative" data-bs-ride="carousel">
                                <div className="carousel-inner" role="listbox">
                                    <div className="carousel-item active rounded">
                                        <img src="/img/hero-img-1.png" className="img-fluid w-100 h-100 bg-secondary rounded" alt="First slide" />
                                        <a href="#" className="btn px-4 py-2 text-white rounded">Trái cây</a>
                                    </div>
                                    <div className="carousel-item rounded">
                                        <img src="/img/hero-img-2.jpg" className="img-fluid w-100 h-100 rounded" alt="Second slide" />
                                        <a href="#" className="btn px-4 py-2 text-white rounded">Rau củ</a>
                                    </div>
                                </div>
                                <button className="carousel-control-prev" type="button" data-bs-target="#carouselId" data-bs-slide="prev">
                                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                                    <span className="visually-hidden">Trước</span>
                                </button>
                                <button className="carousel-control-next" type="button" data-bs-target="#carouselId" data-bs-slide="next">
                                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                                    <span className="visually-hidden">Sau</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Hero End */}

            {/* Featurs Section Start */}
            <div className="container-fluid featurs py-5">
                <div className="container py-5">
                    <div className="row g-4">
                        {serviceFeatures.map((feature) => (
                            <div className="col-md-6 col-lg-3" key={feature.id}>
                                <div className="featurs-item text-center rounded bg-light p-4">
                                    <div className="featurs-icon btn-square rounded-circle bg-secondary mb-5 mx-auto">
                                        <i className={`${feature.icon} fa-3x text-white`}></i>
                                    </div>
                                    <div className="featurs-content text-center">
                                        <h5>{feature.title}</h5>
                                        <p className="mb-0">{feature.description}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            {/* Featurs Section End */}

            {/* Fruits Shop Start*/}
            <div className="container-fluid fruite py-5">
                <div className="container py-5">
                    <div className="tab-class text-center">
                        <div className="row g-4">
                            <div className="col-lg-4 text-start">
                                <h1>Sản phẩm của chúng tôi</h1>
                            </div>
                            <div className="col-lg-8 text-end">
                                <ul className="nav nav-pills d-inline-flex text-center mb-5">
                                    <li className="nav-item">
                                        <a className={`d-flex m-2 py-2 bg-light rounded-pill ${activeTab === 'All' ? 'active' : ''}`} 
                                           onClick={(e) => { e.preventDefault(); setActiveTab('All'); }} href="#">
                                            <span className="text-dark" style={{ width: '130px' }}>Tất cả</span>
                                        </a>
                                    </li>
                                    <li className="nav-item">
                                        <a className={`d-flex py-2 m-2 bg-light rounded-pill ${activeTab === 'Rau củ' ? 'active' : ''}`} 
                                           onClick={(e) => { e.preventDefault(); setActiveTab('Rau củ'); }} href="#">
                                            <span className="text-dark" style={{ width: '130px' }}>Rau củ</span>
                                        </a>
                                    </li>
                                    <li className="nav-item">
                                        <a className={`d-flex m-2 py-2 bg-light rounded-pill ${activeTab === 'Trái cây' ? 'active' : ''}`} 
                                           onClick={(e) => { e.preventDefault(); setActiveTab('Trái cây'); }} href="#">
                                            <span className="text-dark" style={{ width: '130px' }}>Trái cây</span>
                                        </a>
                                    </li>
                                    <li className="nav-item">
                                        <a className={`d-flex m-2 py-2 bg-light rounded-pill ${activeTab === 'Bánh mì' ? 'active' : ''}`} 
                                           onClick={(e) => { e.preventDefault(); setActiveTab('Bánh mì'); }} href="#">
                                            <span className="text-dark" style={{ width: '130px' }}>Bánh mì</span>
                                        </a>
                                    </li>
                                    <li className="nav-item">
                                        <a className={`d-flex m-2 py-2 bg-light rounded-pill ${activeTab === 'Thịt' ? 'active' : ''}`} 
                                           onClick={(e) => { e.preventDefault(); setActiveTab('Thịt'); }} href="#">
                                            <span className="text-dark" style={{ width: '130px' }}>Thịt</span>
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="tab-content">
                            <div id="tab-1" className="tab-pane fade show p-0 active">
                                <div className="row g-4">
                                    <div className="col-lg-12">
                                        <div className="row g-4">
                                            {filteredProducts.map((product) => (
                                                <div className="col-md-6 col-lg-4 col-xl-3" key={product.id}>
                                                    <div className="rounded position-relative fruite-item">
                                                        <div className="fruite-img">
                                                            <img src={`/img/${product.img}`} className="img-fluid w-100 rounded-top" style={{ height: '200px', objectFit: 'cover' }} alt={product.name} />
                                                        </div>
                                                        <div className="text-white bg-secondary px-3 py-1 rounded position-absolute" style={{ top: '10px', left: '10px' }}>Trái cây</div>
                                                        <div className="p-4 border border-secondary border-top-0 rounded-bottom">
                                                            <h4>{product.name}</h4>
                                                            <p>Sản phẩm của cửa hàng rất tươi ngon, tôi hoàn toàn yên tâm khi sử dụng cho gia đình mình. Dịch vụ giao hàng cũng rất nhanh chóng.</p>
                                                            <div className="d-flex justify-content-between flex-lg-wrap">
                                                                <p className="text-dark fs-5 fw-bold mb-0">${product.price} / kg</p>
                                                                <button onClick={() => addToCart(product)} className="btn border border-secondary rounded-pill px-3 text-primary"><i className="fa fa-shopping-bag me-2 text-primary"></i> Thêm vào giỏ</button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>      
                </div>
            </div>
            {/* Fruits Shop End*/}

            {/* Featurs Start */}
            <div className="container-fluid service py-5">
                <div className="container py-5">
                    <div className="row g-4 justify-content-center">
                        {serviceBanners.map((banner) => (
                            <div className="col-md-6 col-lg-4" key={banner.id}>
                                <a href="#">
                                    <div className={`service-item ${banner.bgColor.replace('bg-', 'border-')} rounded border ${banner.bgColor}`}>
                                        <img src={`/img/${banner.img}`} className="img-fluid rounded-top w-100" alt={banner.title} />
                                        <div className="px-4 rounded-bottom">
                                            <div className={`${banner.bgColor === 'bg-dark' ? 'bg-light' : (banner.bgColor === 'bg-secondary' ? 'bg-primary' : 'bg-secondary')} text-center p-4 rounded`}>
                                                <h5 className={banner.bgColor === 'bg-dark' ? 'text-primary' : 'text-white'}>{banner.title}</h5>
                                                <h3 className="mb-0">{banner.subtitle}</h3>
                                            </div>
                                        </div>
                                    </div>
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            {/* Featurs End */}

            {/* Vesitable Shop Start*/}
            <div className="container-fluid vesitable py-5">
                <div className="container py-5">
                    <h1 className="mb-0">Rau củ hữu cơ tươi sạch</h1>
                    <div className="owl-carousel vegetable-carousel justify-content-center">
                        {vegetableProducts.map((product) => (
                            <div className="border border-primary rounded position-relative vesitable-item" key={product.id}>
                                <div className="vesitable-img">
                                    <img src={`/img/${product.img}`} className="img-fluid w-100 rounded-top" style={{ height: '200px', objectFit: 'cover' }} alt={product.name} />
                                </div>
                                <div className="text-white bg-primary px-3 py-1 rounded position-absolute" style={{ top: '10px', right: '10px' }}>{product.category}</div>
                                <div className="p-4 rounded-bottom">
                                    <h4>{product.name}</h4>
                                    <p>Sản phẩm của cửa hàng rất tươi ngon, tôi hoàn toàn yên tâm khi sử dụng cho gia đình mình. Dịch vụ giao hàng cũng rất nhanh chóng.</p>
                                    <div className="d-flex justify-content-between flex-lg-wrap">
                                        <p className="text-dark fs-5 fw-bold mb-0">${product.price} / kg</p>
                                        <button onClick={() => addToCart(product)} className="btn border border-secondary rounded-pill px-3 text-primary"><i className="fa fa-shopping-bag me-2 text-primary"></i> Thêm vào giỏ</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            {/* Vesitable Shop End */}

            {/* Banner Section Start*/}
            <div className="container-fluid banner bg-secondary my-5">
                <div className="container py-5">
                    <div className="row g-4 align-items-center">
                        <div className="col-lg-6">
                            <div className="py-4">
                                <h1 className="display-3 text-white">Trái cây ngoại nhập</h1>
                                <p className="fw-normal display-3 text-dark mb-4">tại cửa hàng</p>
                                <p className="mb-4 text-dark">Chúng tôi cung cấp những loại trái cây chất lượng nhất từ các vườn cây hữu cơ trên toàn thế giới.</p>
                                <a href="#" className="banner-btn btn border-2 border-white rounded-pill text-dark py-3 px-5">MUA NGAY</a>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="position-relative">
                                <img src="/img/baner-1.png" className="img-fluid w-100 rounded" alt="" />
                                <div className="d-flex align-items-center justify-content-center bg-white rounded-circle position-absolute" style={{ width: '140px', height: '140px', top: 0, left: 0 }}>
                                    <h1 style={{ fontSize: '100px' }}>1</h1>
                                    <div className="d-flex flex-column">
                                        <span className="h2 mb-0">50$</span>
                                        <span className="h4 text-muted mb-0">kg</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Banner Section End */}

            {/* Bestsaler Product Start */}
            <div className="container-fluid py-5">
                <div className="container py-5">
                    <div className="text-center mx-auto mb-5" style={{ maxWidth: '700px' }}>
                        <h1 className="display-4">Sản phẩm bán chạy</h1>
                        <p>Danh sách những sản phẩm được khách hàng yêu thích và tin dùng nhất tại cửa hàng chúng tôi.</p>
                    </div>
                    <div className="row g-4">
                        {bestsellerProducts.map((product, index) => (
                            <div className={`col-lg-6 ${index >= 6 ? 'col-xl-3' : 'col-xl-4'}`} key={product.id}>
                                {index < 6 ? (
                                    <div className="p-4 rounded bg-light">
                                        <div className="row align-items-center">
                                            <div className="col-6">
                                                <img src={`/img/${product.img}`} className="img-fluid rounded-circle w-100" alt={product.name} />
                                            </div>
                                            <div className="col-6">
                                                <a href="#" className="h5">{product.name}</a>
                                                <div className="d-flex my-3">
                                                    <i className="fas fa-star text-primary"></i>
                                                    <i className="fas fa-star text-primary"></i>
                                                    <i className="fas fa-star text-primary"></i>
                                                    <i className="fas fa-star text-primary"></i>
                                                    <i className="fas fa-star"></i>
                                                </div>
                                                <h4 className="mb-3">{product.price} $</h4>
                                                <button onClick={() => addToCart(product)} className="btn border border-secondary rounded-pill px-3 text-primary"><i className="fa fa-shopping-bag me-2 text-primary"></i> Thêm vào giỏ</button>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="text-center">
                                        <div className="rounded bg-light p-0 mb-4">
                                            <img src={`/img/${product.img}`} className="img-fluid rounded w-100" style={{ height: '200px', objectFit: 'cover' }} alt={product.name} />
                                        </div>
                                        <div className="p-2">
                                            <a href="#" className="h5">{product.name}</a>
                                            <div className="d-flex justify-content-center my-3">
                                                <i className="fas fa-star text-primary"></i>
                                                <i className="fas fa-star text-primary"></i>
                                                <i className="fas fa-star text-primary"></i>
                                                <i className="fas fa-star text-primary"></i>
                                                <i className="fas fa-star"></i>
                                            </div>
                                            <h4 className="mb-3">{product.price} $</h4>
                                            <button onClick={() => addToCart(product)} className="btn border border-secondary rounded-pill px-3 text-primary"><i className="fa fa-shopping-bag me-2 text-primary"></i> Thêm vào giỏ</button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            {/* Bestsaler Product End */}

            {/* Fact Start */}
            <div className="container-fluid py-5">
                <div className="container">
                    <div className="bg-light p-5 rounded">
                        <div className="row g-4 justify-content-center">
                            <div className="col-md-6 col-lg-6 col-xl-3">
                                <div className="counter bg-white rounded p-5">
                                    <i className="fa fa-users text-secondary"></i>
                                    <h4>Khách hàng hài lòng</h4>
                                    <h1>1963</h1>
                                </div>
                            </div>
                            <div className="col-md-6 col-lg-6 col-xl-3">
                                <div className="counter bg-white rounded p-5">
                                    <i className="fa fa-users text-secondary"></i>
                                    <h4>Chất lượng dịch vụ</h4>
                                    <h1>99%</h1>
                                </div>
                            </div>
                            <div className="col-md-6 col-lg-6 col-xl-3">
                                <div className="counter bg-white rounded p-5">
                                    <i className="fa fa-users text-secondary"></i>
                                    <h4>Chứng chỉ chất lượng</h4>
                                    <h1>33</h1>
                                </div>
                            </div>
                            <div className="col-md-6 col-lg-6 col-xl-3">
                                <div className="counter bg-white rounded p-5">
                                    <i className="fa fa-users text-secondary"></i>
                                    <h4>Sản phẩm hiện có</h4>
                                    <h1>789</h1>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Fact End */}

            {/* Tastimonial Start */}
            <div className="container-fluid testimonial py-5">
                <div className="container py-5">
                    <div className="testimonial-header text-center">
                        <h4 className="text-primary">Đánh giá khách hàng</h4>
                        <h1 className="display-5 mb-5 text-dark">Khách hàng nói gì về chúng tôi!</h1>
                    </div>
                    <div className="owl-carousel testimonial-carousel">
                        {[1, 2, 3].map((item) => (
                            <div className="testimonial-item img-border-radius bg-light rounded p-4" key={item}>
                                <div className="position-relative">
                                    <i className="fa fa-quote-right fa-2x text-secondary position-absolute" style={{ bottom: '30px', right: 0 }}></i>
                                    <div className="mb-4 pb-4 border-bottom border-secondary">
                                        <p className="mb-0">Sản phẩm rất tuyệt vời, tôi sẽ tiếp tục ủng hộ cửa hàng trong tương lai. Trái cây tươi và đóng gói rất cẩn thận.</p>
                                    </div>
                                    <div className="d-flex align-items-center flex-nowrap">
                                        <div className="bg-secondary rounded">
                                            <img src="/img/testimonial-1.jpg" className="img-fluid rounded" style={{ width: '100px', height: '100px' }} alt="" />
                                        </div>
                                        <div className="ms-4 d-block">
                                            <h4 className="text-dark">Tên khách hàng</h4>
                                            <p className="m-0 pb-3">Nghề nghiệp</p>
                                            <div className="d-flex pe-5">
                                                <i className="fas fa-star text-primary"></i>
                                                <i className="fas fa-star text-primary"></i>
                                                <i className="fas fa-star text-primary"></i>
                                                <i className="fas fa-star text-primary"></i>
                                                <i className="fas fa-star"></i>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            {/* Tastimonial End */}
        </>
    )
}

export default Home
