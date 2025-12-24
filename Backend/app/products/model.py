from extensions import db
from datetime import datetime

class Product(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    product_label = db.Column(db.String(100), nullable=False)
    category = db.Column(db.Text)
    mrp = db.Column(db.Float, nullable=False)
    distributor_rate = db.Column(db.Float)
    retailer_price = db.Column(db.Float)
    uom_unit = db.Column(db.String(50))
    uom_value = db.Column(db.Float)
    crt = db.Column(db.Integer)
    image_url = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    def to_dict(self):
        return {
            "id": self.id,
            "name": self.product_label,
            "category": self.category,
            "mrp": self.mrp,
            "distributorRate": self.distributor_rate,
            "retailerPrice": self.retailer_price,
            "uomUnit": self.uom_unit,
            "uom": self.uom_value,
            "crt": self.crt,
            "imageUrl": self.image_url,
        }

"""
To create the corresponding table in the database, you can use the following SQL command:

CREATE TABLE product (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_label TEXT NOT NULL,
    category TEXT,
    mrp REAL NOT NULL,
    distributor_rate REAL,
    retailer_price REAL,
    uom_unit TEXT,
    uom_value REAL,
    crt INTEGER,
    image_url TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

"""
