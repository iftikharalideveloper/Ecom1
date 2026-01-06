import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { useRef } from "react";
import useDocumentTitle from "../hooks/useDocumentTitle";

const Invoice = () => {
  useDocumentTitle('ECOM1 - Invoice')
  const { order } = useCart();
  const invoiceRef = useRef();

  if (!order) {
    return (
      <div className="container mt-5 text-center">
        <h2>No Invoice Found</h2>
        <Link to="/products" className="btn btn-dark mt-3">
          Back to Products
        </Link>
      </div>
    );
  }

  // PDF Download Function
  const downloadPDF = () => {
    const input = invoiceRef.current;
    html2canvas(input, { scale: 2 }).then(canvas => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "pt", "a4");
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Invoice_${order.orderId}.pdf`);
    });
  };

  return (
    <div className="container mt-5 mb-5">
      <div className="card shadow-sm p-4" ref={invoiceRef}>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold text-success">Invoice</h2>
          <div>
            <button
              className="btn btn-outline-primary me-2"
              onClick={() => window.print()}
            >
              🖨 Print
            </button>
            <button
              className="btn btn-outline-success"
              onClick={downloadPDF}
            >
              💾 Download PDF
            </button>
          </div>
        </div>

        {/* Customer Info */}
        <div className="row mb-3">
          <div className="col-md-6">
            <h5>Order Info</h5>
            <p>
              <strong>Order ID:</strong> {order.orderId}<br />
              <strong>Date:</strong> {order.date}
            </p>
          </div>
          <div className="col-md-6">
            <h5>Customer Info</h5>
            <p>
              <strong>Name:</strong> {order.customer.name}<br />
              <strong>Email:</strong> {order.customer.email}<br />
              <strong>Phone:</strong> {order.customer.phone}<br />
              {order.customer.city && (
                <>
                  <strong>City:</strong> {order.customer.city}<br />
                </>
              )}
              <strong>Address:</strong> {order.customer.address}
            </p>
          </div>
        </div>

        {/* Items Grid */}
        <div className="table-responsive">
          <table className="table table-bordered align-middle text-center">
            <thead className="table-dark">
              <tr>
                <th>Image</th>
                <th>Product</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map(item => (
                <tr key={item.id}>
                  <td style={{ width: "100px" }}>
                    <img
                      src={item.image}
                      alt={item.title}
                      className="img-fluid rounded"
                    />
                  </td>
                  <td>{item.title}</td>
                  <td>{item.quantity}</td>
                  <td>$ {item.price}</td>
                  <td>$ {item.price * item.quantity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Total */}
        <div className="d-flex justify-content-end fs-5 fw-bold mt-3">
          Grand Total: $ {order.total}
        </div>

        <div className="text-center mt-4">
          <Link to="/products" className="btn btn-success">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Invoice;
