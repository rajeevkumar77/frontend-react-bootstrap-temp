import React from 'react';

export default function Footer() {
  return (
    <div>
      {/* Footer */}
      <footer className="bg-dark text-white mt-auto">
        <div className="container py-4 d-flex justify-content-between align-items-center">
          <p className="mb-0">&copy; {new Date().getFullYear()} ShopifyX. All rights reserved.</p>
          <div>
            <a href="#" className="text-white text-decoration-none me-3">Privacy</a>
            <a href="#" className="text-white text-decoration-none me-3">Terms</a>
            <a href="#" className="text-white text-decoration-none">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

