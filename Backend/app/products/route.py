import logging
import os
from flask import Blueprint, request, jsonify, current_app, send_from_directory
from extensions import db
from app.products.model import Product
from werkzeug.utils import secure_filename


prod_bp = Blueprint('prod', __name__)

@prod_bp.route('/uploads/<filename>')
def uploaded_file(filename):
    return send_from_directory(current_app.config['UPLOAD_FOLDER'], filename)


@prod_bp.route('/createproduct', methods=['POST'])
def create_product():
    data = request.form 
    image = request.files.get('image')
    print(data)
    if image:
        filename = secure_filename(image.filename)
        upload_path = os.path.join(current_app.config['UPLOAD_FOLDER'], filename)
        image.save(upload_path)
    try:
        new_product = Product(
            product_label=data['name'],
            category=data.get('category'),
            mrp=data['mrp'],
            distributor_rate=data.get('distributorRate'),
            retailer_price=data.get('retailerPrice'),
            uom_unit=data.get('uomUnit'),
            uom_value=data.get('uom'),
            crt=data.get('crt'),
            image_url=f"/uploads/{filename}"
        )
        db.session.add(new_product)
        db.session.commit()
        return jsonify({'message': 'Product created successfully!'}), 201
    except Exception as e:
        logging.error(f"Error creating product: {e}")
        return jsonify({'message': 'Error creating product'}), 500
    

@prod_bp.route('/products', methods=['GET'])
def get_products():
    try:
        page = request.args.get('page', default=1, type=int)
        limit = request.args.get('limit', default=10, type=int)
        offset = (page - 1) * limit

        products = Product.query.offset(offset).limit(limit).all()
        total = Product.query.count()
        print(products)
        return jsonify({
            "data": [p.to_dict() for p in products],
            "page": page,
            "limit": limit,
            "total": total
        }), 200
    except Exception as e:
        logging.error(f"Error fetching products: {e}")
        return jsonify({'message': 'Error fetching products'}), 500
    
@prod_bp.route("/updateproduct/<int:id>",methods=['PUT'])
def update_product(id):
    try:
        product = Product.query.get(id)
        data = request.form
        image = request.files.get("image")

        product.product_label = data.get("name", product.product_label)
        product.category = data.get("category", product.category)
        product.MRP = data.get("mrp", product.MRP)
        product.distributor_rate = data.get("distributorRate", product.distributor_rate)
        product.retailer_rate = data.get("retailerPrice", product.retailer_rate)
        product.UOM_unit = data.get("uomUnit", product.UOM_unit)
        product.UOM_value = data.get("uom", product.UOM_value)
        product.CRT = data.get("crt", product.CRT)

        if image:
            filename = secure_filename(image.filename)
            upload_path = os.path.join(current_app.config["UPLOAD_FOLDER"], filename)
            image.save(upload_path)
            product.Image_URL = f"/uploads/{filename}"

        db.session.commit()
        return jsonify({
            "message": "Product updated successfully",
            "product": product.to_dict()
        }), 200
 
    except Exception as e:
        logging.error(f"Error fetching products: {e}")
        return jsonify({'message': 'Error fetching products'}), 500
    