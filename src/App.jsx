import { useState } from "react";
import axios from "axios";

function App() {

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

    values[index][e.target.name] = e.target.value;

    const price =
      parseFloat(values[index].price) || 0;

    const quantity =
      parseFloat(values[index].quantity) || 0;

    values[index].amount = price * quantity;

    setItems(values);
  };

  // ADD ITEM ROW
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

  // DELETE ROW
  const deleteItemRow = (index) => {

    if (items.length === 1) {

      alert("At least one item row is required");

      return;
    }

    const updatedItems =
      items.filter((_, i) => i !== index);

    setItems(updatedItems);
  };

  // RESET FORM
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
  };

  // EXPORT BILL
  const exportBill = async () => {

    const invoiceData = {

      customerName: customer.customerName,

      customerEmail: customer.customerEmail,

      customerMobile: customer.customerMobile,

      customerAddress: customer.customerAddress,

      items: items

    };

    try {

      // SAVE INVOICE
      const response = await axios.post(

        "https://billing-backend-orxi.onrender.com/invoice",

        invoiceData

      );

      const invoiceId = response.data.id;

      // DOWNLOAD PDF
      const pdfResponse = await axios.get(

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

      // SUCCESS MESSAGE
      if (customer.customerEmail) {

        alert(
          "Bill Downloaded Successfully & Mail Sent Successfully"
        );

      } else {

        alert(
          "Bill Downloaded Successfully"
        );
      }

    } catch (error) {

      console.log(error);

      alert("Error while generating bill");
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

    <div
      className="container-fluid py-4"
      style={{
        background:
          "linear-gradient(135deg, #dfe9f3 0%, #ffffff 100%)",
        minHeight: "100vh"
      }}
    >

      <div className="row justify-content-center">

        <div className="col-lg-11">

          <div
            className="card border-0 shadow-lg p-4"
            style={{
              borderRadius: "28px",
              background: "white"
            }}
          >

            {/* HEADER */}

            <div className="d-flex align-items-center gap-3 mb-4">

              <div
                style={{
                  width: "80px",
                  height: "80px",
                  borderRadius: "50%",
                  background:
                    "linear-gradient(to right, #4facfe, #00f2fe)",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  color: "white",
                  fontSize: "34px",
                  fontWeight: "bold",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.2)"
                }}
              >
                VT
              </div>

              <div>

                <h1
                  className="m-0"
                  style={{
                    color: "#0d6efd",
                    fontWeight: "bold"
                  }}
                >
                  Vivek Traders
                </h1>

                <p
                  className="m-0 text-muted"
                  style={{
                    fontSize: "20px"
                  }}
                >
                  Smart Premium Billing System
                </p>

              </div>

            </div>

            {/* CUSTOMER DETAILS */}

            <div className="row mb-4">

              <div className="col-md-3">

                <label className="fw-bold mb-2">
                  Customer Name
                </label>

                <input
                  type="text"
                  className="form-control shadow-sm"
                  name="customerName"
                  value={customer.customerName}
                  onChange={handleCustomerChange}
                  placeholder="Enter name"
                />

              </div>

              <div className="col-md-3">

                <label className="fw-bold mb-2">
                  Customer Email
                </label>

                <input
                  type="email"
                  className="form-control shadow-sm"
                  name="customerEmail"
                  value={customer.customerEmail}
                  onChange={handleCustomerChange}
                  placeholder="Enter email"
                />

              </div>

              <div className="col-md-3">

                <label className="fw-bold mb-2">
                  Mobile Number
                </label>

                <input
                  type="text"
                  className="form-control shadow-sm"
                  name="customerMobile"
                  value={customer.customerMobile}
                  onChange={handleCustomerChange}
                  placeholder="Enter mobile"
                />

              </div>

              <div className="col-md-3">

                <label className="fw-bold mb-2">
                  Customer Address
                </label>

                <input
                  type="text"
                  className="form-control shadow-sm"
                  name="customerAddress"
                  value={customer.customerAddress}
                  onChange={handleCustomerChange}
                  placeholder="Enter address"
                />

              </div>

            </div>

            {/* TABLE */}

            <div
              className="table-responsive"
              style={{
                border: "1px solid #d9d9d9",
                borderRadius: "14px",
                overflow: "hidden"
              }}
            >

              <table
                className="table table-bordered align-middle mb-0"
                style={{
                  backgroundColor: "white"
                }}
              >

                <thead
                  style={{
                    backgroundColor: "#f8fbff"
                  }}
                >

                  <tr>

                    <th className="text-center">
                      Sr No
                    </th>

                    <th className="text-center">
                      Item Name
                    </th>

                    <th className="text-center">
                      Price
                    </th>

                    <th className="text-center">
                      Quantity
                    </th>

                    <th className="text-center">
                      Amount
                    </th>

                    <th className="text-center">
                      Action
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {
                    items.map((item, index) => (

                      <tr key={index}>

                        <td className="text-center fw-bold">
                          {index + 1}
                        </td>

                        <td>

                          <input
                            type="text"
                            className="form-control"
                            name="itemName"
                            value={item.itemName}
                            onChange={(e) =>
                              handleItemChange(index, e)
                            }
                            placeholder="Item name"
                          />

                        </td>

                        <td>

                          <input
                            type="number"
                            className="form-control"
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
                            className="form-control"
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
                            className="form-control"
                            value={item.amount}
                            readOnly
                          />

                        </td>

                        <td>

                          <div className="d-flex gap-2 justify-content-center">

                            <button
                              className="btn btn-success"
                              onClick={addItemRow}
                            >
                              +
                            </button>

                            <button
                              className="btn btn-danger"
                              onClick={() => deleteItemRow(index)}
                            >
                              🗑
                            </button>

                          </div>

                        </td>

                      </tr>
                    ))
                  }

                  {/* TOTAL ROW */}

                  <tr
                    style={{
                      backgroundColor: "#fcfcfc",
                      fontWeight: "bold"
                    }}
                  >

                    <td colSpan="3"></td>

                    <td
                      className="text-center"
                      style={{
                        color: "#0d6efd",
                        fontSize: "18px"
                      }}
                    >
                      Total Quantity =
                      <br />
                      {totalQuantity}
                    </td>

                    <td
                      className="text-center"
                      style={{
                        color: "green",
                        fontSize: "18px"
                      }}
                    >
                      Grand Total =
                      <br />
                      ₹ {grandTotal}
                    </td>

                    <td></td>

                  </tr>

                </tbody>

              </table>

            </div>

            {/* DOTTED LINE */}

            <div
              style={{
                borderBottom:
                  "3px dotted #d5d5d5",
                marginTop: "35px",
                marginBottom: "35px"
              }}
            ></div>

            {/* BUTTONS */}

            <div
              className="d-flex justify-content-center gap-4"
            >

              <button
                className="btn btn-danger shadow"
                onClick={resetForm}
                style={{
                  width: "220px",
                  height: "55px",
                  borderRadius: "12px",
                  fontWeight: "bold",
                  fontSize: "22px"
                }}
              >
                🔄 Reset
              </button>

              <button
                className="btn btn-primary shadow"
                onClick={exportBill}
                style={{
                  width: "220px",
                  height: "55px",
                  borderRadius: "12px",
                  fontWeight: "bold",
                  fontSize: "22px"
                }}
              >
                ⬇ Export Bill
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default App;