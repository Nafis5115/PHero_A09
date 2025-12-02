import React from "react";

const Footer = () => {
  return (
    <div>
      <footer className="mt-12 bg-white border-t">
        <div className="container mx-auto px-6 lg:px-12 py-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <div className="text-xl font-bold text-indigo-600">SkillSwap</div>
            <p className="text-sm text-gray-500 mt-2">
              A local skill exchange platform to learn and teach in your
              community.
            </p>
          </div>
          <div>
            <h4 className="font-semibold">Contact</h4>
            <div className="text-sm text-gray-500 mt-2">
              support@skillswap.com
              <br />
              +880 1XXXXXXXXX
            </div>
          </div>
          <div>
            <h4 className="font-semibold">Follow</h4>
            <div className="flex gap-3 mt-2">
              <a className="text-sm text-indigo-600">Facebook</a>
              <a className="text-sm text-indigo-600">Twitter</a>
              <a className="text-sm text-indigo-600">Instagram</a>
            </div>
            <div className="text-xs text-gray-400 mt-4">
              Privacy • Terms • Cookies
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
