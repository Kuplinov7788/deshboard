import React from "react";

const Menu = (props) => {
  return (
    <div>
      <div className="overflow-x-auto">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th>Name</th>
              <th>Job</th>
              <th>Email</th>
              <th>Country</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {props.user.map((e, index) => (
              <tr key={index}>
                <th>{e?.customer_name}</th>
                <td>{e?.Company}</td>
                <td>{e?.phoneNumber}</td>
                <td>{e?.Email}</td>
                <td>{e?.Country}</td>
                <td
                  className={`${
                    e.Status === "Active" ? `text-success` : `text-error`
                  }`}
                >
                  {e?.Status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Menu;
