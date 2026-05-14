import { useState } from "react";
import axios from "axios";

import "./App.css";

import { motion } from "framer-motion";

import {
  FaPlus,
  FaTrash,
  FaFileExport,
  FaUndo,
  FaEye,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt
} from "react-icons/fa";

import { ClipLoader } from "react-spinners";

import toast, { Toaster } from "react-hot-toast";

function App() {

  const [loading, setLoading] = useState(false);

  const currentDate =
    new Date().toLocaleDateString();

  const [customer, setCustomer] = useState({

    customerName: "",
    customerEmail: "",
    customerMobile: "",
    customerAddress: ""

  });

  const [items, setItems] = useState([

    {
      itemName: "",
      price: "",
      quantity: "",
      amount: ""
    }

  ]);

  // CUSTOMER INPUT
  const handleCustomerChange = (e) => {

    setCustomer({

      ...customer,

      [e.target.name]: e.target.value

    });
  };

  // ITEM INPUT
  const handleItemChange = (index, e) => {

    const values = [...items];

    values[index][e.target.name] =
      e.target.value;

    const price =
      parseFloat(values[index].price) || 0;

    const quantity =
      parseFloat(values[index].quantity) || 0;

    values[index].amount =
      price * quantity;

    setItems(values);
  };

  // ADD ITEM
  const addItemRow = () => {

    setItems([

      ...items,

      {
        itemName: "",
        price: "",
        quantity: "",
        amount: ""
      }

    ]);
  };

  // DELETE ITEM
  const deleteItemRow = (index) => {

    if (items.length === 1) {

      toast.error(
        "At least one item row is required"
      );

      return;
    }

    const updatedItems =
      items.filter((_, i) => i !== index);

    setItems(updatedItems);
  };

  // RESET
  const resetForm = () => {

    setCustomer({

      customerName: "",
      customerEmail: "",
      customerMobile: "",
      customerAddress: ""

    });

    setItems([

      {
        itemName: "",
        price: "",
        quantity: "",
        amount: ""
      }

    ]);

    toast.success("Form Reset Successfully");
  };

  // PREVIEW
  const previewBill = () => {

    toast.success(
      "Preview feature coming next"
    );
  };

  // EXPORT BILL
  const exportBill = async () => {

    const invoiceData = {

      customerName:
        customer.customerName,

      customerEmail:
        customer.customerEmail,

      customerMobile:
        customer.customerMobile,

      customerAddress:
        customer.customerAddress,

      items: items

    };

    try {

      setLoading(true);

      // SAVE INVOICE
      const response = await axios.post(

        "https://billing-backend-orxi.onrender.com/invoice",

        invoiceData

      );

      const invoiceId =
        response.data.id;

      // DOWNLOAD PDF
      const pdfResponse =
        await axios.get(

          `https://billing-backend-orxi.onrender.com/invoice/pdf/${invoiceId}`,

          {
            responseType: "blob"
          }

        );

      // LOCAL DOWNLOAD
      const url =
        window.URL.createObjectURL(

          new Blob([pdfResponse.data])

        );

      const link =
        document.createElement("a");

      link.href = url;

      link.setAttribute(

        "download",

        `${response.data.invoiceNumber}.pdf`

      );

      document.body.appendChild(link);

      link.click();

      setLoading(false);

      if (customer.customerEmail) {

        toast.success(

          "Bill Downloaded & Mail Sent Successfully"

        );

      } else {

        toast.success(

          "Bill Downloaded Successfully"

        );
      }

    } catch (error) {

      console.log(error);

      setLoading(false);

      toast.error(

        "Error while generating bill"

      );
    }
  };

  // TOTAL QUANTITY
  const totalQuantity =
    items.reduce(

      (total, item) =>

        total +
        (parseInt(item.quantity) || 0),

      0
    );

  // GRAND TOTAL
  const grandTotal =
    items.reduce(

      (total, item) =>

        total +
        (parseFloat(item.amount) || 0),

      0
    );

  return (

    <div className="main-container">

      <Toaster position="top-right" />

      {/* LOADING */}

      {
        loading && (

          <div className="loading-overlay">

            <ClipLoader
              color="#7c3aed"
              size={80}
            />

          </div>
        )
      }

      {/* BACKGROUND BLUR */}

      <div className="background-blur blur-one"></div>

      <div className="background-blur blur-two"></div>

      <div className="container-fluid">

        <motion.div

          initial={{
            opacity: 0,
            y: 40
          }}

          animate={{
            opacity: 1,
            y: 0
          }}

          transition={{
            duration: 0.7
          }}

          className="billing-card"
        >

          {/* HEADER */}

          <div className="row align-items-center">

            <div className="col-lg-8">

              <div className="d-flex align-items-center gap-4">

                <div className="logo-circle">
                  VT
                </div>

                <div>

                  <h1 className="brand-title">
                    Vivek Traders
                  </h1>

                  <p className="brand-subtitle">
                    Smart Premium Billing System
                  </p>

                </div>

              </div>

            </div>

            <div className="col-lg-4">

              <div className="top-right-card">

                <h6>
                  Invoice Dashboard
                </h6>

                <p>
                  Date : {currentDate}
                </p>

                <p>
                  Status : Active
                </p>

              </div>

            </div>

          </div>

          {/* FORM */}

          <div className="form-section">

            <h3 className="section-title">
              Customer Information
            </h3>

            <div className="row g-4">

              <div className="col-md-3">

                <div className="position-relative">

                  <FaUser
                    style={{
                      position: "absolute",
                      top: "20px",
                      left: "15px",
                      color: "#7c3aed"
                    }}
                  />

                  <input
                    type="text"
                    className="form-control premium-input ps-5"
                    name="customerName"
                    value={customer.customerName}
                    onChange={handleCustomerChange}
                    placeholder="Customer Name"
                  />

                </div>

              </div>

              <div className="col-md-3">

                <div className="position-relative">

                  <FaEnvelope
                    style={{
                      position: "absolute",
                      top: "20px",
                      left: "15px",
                      color: "#7c3aed"
                    }}
                  />

                  <input
                    type="email"
                    className="form-control premium-input ps-5"
                    name="customerEmail"
                    value={customer.customerEmail}
                    onChange={handleCustomerChange}
                    placeholder="Customer Email"
                  />

                </div>

              </div>

              <div className="col-md-3">

                <div className="position-relative">

                  <FaPhone
                    style={{
                      position: "absolute",
                      top: "20px",
                      left: "15px",
                      color: "#7c3aed"
                    }}
                  />

                  <input
                    type="text"
                    className="form-control premium-input ps-5"
                    name="customerMobile"
                    value={customer.customerMobile}
                    onChange={handleCustomerChange}
                    placeholder="Mobile Number"
                  />

                </div>

              </div>

              <div className="col-md-3">

                <div className="position-relative">

                  <FaMapMarkerAlt
                    style={{
                      position: "absolute",
                      top: "20px",
                      left: "15px",
                      color: "#7c3aed"
                    }}
                  />

                  <input
                    type="text"
                    className="form-control premium-input ps-5"
                    name="customerAddress"
                    value={customer.customerAddress}
                    onChange={handleCustomerChange}
                    placeholder="Customer Address"
                  />

                </div>

              </div>

            </div>

          </div>

          {/* TABLE */}

          <div className="billing-table table-responsive">

            <table className="table align-middle">

              <thead>

                <tr>

                  <th>Sr No</th>

                  <th>Item Name</th>

                  <th>Price</th>

                  <th>Quantity</th>

                  <th>Amount</th>

                  <th>Action</th>

                </tr>

              </thead>

              <tbody>

                {
                  items.map((item, index) => (

                    <tr key={index}>

                      <td className="fw-bold">
                        {index + 1}
                      </td>

                      <td>

                        <input
                          type="text"
                          className="form-control premium-input"
                          name="itemName"
                          value={item.itemName}
                          onChange={(e) =>
                            handleItemChange(index, e)
                          }
                          placeholder="Item Name"
                        />

                      </td>

                      <td>

                        <input
                          type="number"
                          className="form-control premium-input"
                          name="price"
                          value={item.price}
                          onChange={(e) =>
                            handleItemChange(index, e)
                          }
                          placeholder="Price"
                        />

                      </td>

                      <td>

                        <input
                          type="number"
                          className="form-control premium-input"
                          name="quantity"
                          value={item.quantity}
                          onChange={(e) =>
                            handleItemChange(index, e)
                          }
                          placeholder="Qty"
                        />

                      </td>

                      <td>

                        <input
                          type="text"
                          className="form-control premium-input"
                          value={item.amount}
                          readOnly
                        />

                      </td>

                      <td>

                        <div className="d-flex gap-2 justify-content-center">

                          <button
                            className="action-btn add-btn"
                            onClick={addItemRow}
                          >

                            <FaPlus />

                          </button>

                          <button
                            className="action-btn delete-btn"
                            onClick={() =>
                              deleteItemRow(index)
                            }
                          >

                            <FaTrash />

                          </button>

                        </div>

                      </td>

                    </tr>
                  ))
                }

              </tbody>

            </table>

          </div>

          {/* SUMMARY */}

          <div className="summary-card">

            <div className="row g-4">

              <div className="col-md-6">

                <div className="summary-box">

                  <h4>
                    Total Quantity
                  </h4>

                  <h2>
                    {totalQuantity}
                  </h2>

                </div>

              </div>

              <div className="col-md-6">

                <div className="summary-box">

                  <h4>
                    Grand Total
                  </h4>

                  <h2>
                    ₹ {grandTotal}
                  </h2>

                </div>

              </div>

            </div>

          </div>

          {/* BUTTONS */}

          <div className="button-section">

            <button
              className="premium-btn reset-btn"
              onClick={resetForm}
            >

              <FaUndo className="me-2" />

              Reset

            </button>

            <button
              className="premium-btn preview-btn"
              onClick={previewBill}
            >

              <FaEye className="me-2" />

              Preview

            </button>

            <button
              className="premium-btn export-btn"
              onClick={exportBill}
            >

              <FaFileExport className="me-2" />

              Export Bill

            </button>

          </div>

        </motion.div>

      </div>

    </div>
  );
}

export default App;