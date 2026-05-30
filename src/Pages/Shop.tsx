import { useStore } from '../store/useStore'
import { Link } from 'react-router-dom'

const Shop = () => {
    const { addToCart } = useStore();
    
    const products = [
        { id: 1, name: 'Nho', price: 4.99, img: 'fruite-item-5.jpg', category: 'Trái cây' },
        { id: 2, name: 'Nho', price: 4.99, img: 'fruite-item-5.jpg', category: 'Trái cây' },
        { id: 3, name: 'Mâm xôi', price: 4.99, img: 'fruite-item-2.jpg', category: 'Trái cây' },
        { id: 4, name: 'Mơ', price: 4.99, img: 'fruite-item-4.jpg', category: 'Trái cây' },
        { id: 5, name: 'Chuối', price: 4.99, img: 'fruite-item-3.jpg', category: 'Trái cây' },
        { id: 6, name: 'Cam', price: 4.99, img: 'fruite-item-1.jpg', category: 'Trái cây' },
        { id: 7, name: 'Mâm xôi', price: 4.99, img: 'fruite-item-2.jpg', category: 'Trái cây' },
        { id: 8, name: 'Nho', price: 4.99, img: 'fruite-item-5.jpg', category: 'Trái cây' },
        { id: 9, name: 'Cam', price: 4.99, img: 'fruite-item-1.jpg', category: 'Trái cây' }
    ];
    return (
        <>
            {/* Single Page Header start */}
            <div className="container-fluid page-header py-5">
                <h1 className="text-center text-white display-6">Cửa hàng</h1>
                <ol className="breadcrumb justify-content-center mb-0">
                    <li className="breadcrumb-item"><Link to="/">Trang chủ</Link></li>
                    <li className="breadcrumb-item"><a href="#">Trang</a></li>
                    <li className="breadcrumb-item active text-white">Cửa hàng</li>
                </ol>
            </div>
            {/* Single Page Header End */}

            {/* Fruits Shop Start*/}
            <div className="container-fluid fruite py-5">
                <div className="container py-5">
                    <h1 className="mb-4">Cửa hàng trái cây tươi sạch</h1>
                    <div className="row g-4">
                        <div className="col-lg-12">
                            <div className="row g-4">
                                <div className="col-xl-3">
                                    <div className="input-group w-100 mx-auto d-flex">
                                        <input type="search" className="form-control p-3" placeholder="Từ khóa" aria-describedby="search-icon-1" />
                                        <span id="search-icon-1" className="input-group-text p-3"><i className="fa fa-search"></i></span>
                                    </div>
                                </div>
                                <div className="col-6"></div>
                                <div className="col-xl-3">
                                    <div className="bg-light ps-3 py-3 rounded d-flex justify-content-between mb-4">
                                        <label htmlFor="fruits">Sắp xếp:</label>
                                        <select id="fruits" name="fruitlist" className="border-0 form-select-sm bg-light me-3" form="fruitform">
                                            <option value="volvo">Mặc định</option>
                                            <option value="saab">Phổ biến</option>
                                            <option value="opel">Hữu cơ</option>
                                            <option value="audi">Mới nhất</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                            <div className="row g-4">
                                <div className="col-lg-3">
                                    <div className="row g-4">
                                        <div className="col-lg-12">
                                            <div className="mb-3">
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
                                            <div className="mb-3">
                                                <h4 className="mb-2">Giá</h4>
                                                <input type="range" className="form-range w-100" id="rangeInput" name="rangeInput" min="0" max="500" defaultValue="0" />
                                                <output id="amount" name="amount" htmlFor="rangeInput">0</output>
                                            </div>
                                        </div>
                                        <div className="col-lg-12">
                                            <div className="mb-3">
                                                <h4>Bổ sung</h4>
                                                {['Hữu cơ', 'Tươi sạch', 'Bán chạy', 'Giảm giá', 'Khác'].map((type, index) => (
                                                    <div className="mb-2" key={index}>
                                                        <input type="radio" className="me-2" id={`Categories-${index + 1}`} name="Categories-1" value={type} />
                                                        <label htmlFor={`Categories-${index + 1}`}> {type}</label>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="col-lg-12">
                                            <h4 className="mb-3">Sản phẩm nổi bật</h4>
                                            {[1, 2, 3].map((item) => (
                                                <div className="d-flex align-items-center justify-content-start mb-4" key={item}>
                                                    <div className="rounded me-4" style={{ width: '100px', height: '100px' }}>
                                                        <img src={`/img/featur-${item}.jpg`} className="img-fluid rounded" alt="" />
                                                    </div>
                                                    <div>
                                                        <h6 className="mb-2">Chuối tươi</h6>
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
                                <div className="col-lg-9">
                                    <div className="row g-4 justify-content-center">
                                        {products.map((product) => (
                                            <div className="col-md-6 col-lg-6 col-xl-4" key={product.id}>
                                                <div className="rounded position-relative fruite-item">
                                                    <div className="fruite-img">
                                                        <img src={`/img/${product.img}`} className="img-fluid w-100 rounded-top" alt={product.name} />
                                                    </div>
                                                    <div className="text-white bg-secondary px-3 py-1 rounded position-absolute" style={{ top: '10px', left: '10px' }}>{product.category}</div>
                                                    <div className="p-4 border border-secondary border-top-0 rounded-bottom">
                                                        <h4>{product.name}</h4>
                                                        <p>Sản phẩm chất lượng cao, tươi ngon mỗi ngày được nhập khẩu trực tiếp từ các vườn cây uy tín.</p>
                                                        <div className="d-flex justify-content-between flex-lg-wrap">
                                                            <p className="text-dark fs-5 fw-bold mb-0">${product.price} / kg</p>
                                                            <button onClick={() => addToCart(product)} className="btn border border-secondary rounded-pill px-3 text-primary"><i className="fa fa-shopping-bag me-2 text-primary"></i> Thêm vào giỏ</button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                        <div className="col-12">
                                            <div className="pagination d-flex justify-content-center mt-5">
                                                <a href="#" className="rounded">&laquo;</a>
                                                <a href="#" className="active rounded">1</a>
                                                <a href="#" className="rounded">2</a>
                                                <a href="#" className="rounded">3</a>
                                                <a href="#" className="rounded">4</a>
                                                <a href="#" className="rounded">5</a>
                                                <a href="#" className="rounded">6</a>
                                                <a href="#" className="rounded">&raquo;</a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Fruits Shop End*/}
        </>
    )
}

export default Shop
