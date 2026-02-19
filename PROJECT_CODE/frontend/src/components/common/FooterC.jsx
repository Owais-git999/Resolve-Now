import React from "react";
import { MDBFooter } from "mdb-react-ui-kit";

export default function FooterC() {
  return (
    <MDBFooter
      bgColor="dark"
      className="text-center text-lg-left footer-container"
    >
      <div className="text-center p-3">
        <h5 className="footer-title">ResolveNow</h5>
        <p className="footer-year">© {new Date().getFullYear()}</p>
      </div>
    </MDBFooter>
  );
}
