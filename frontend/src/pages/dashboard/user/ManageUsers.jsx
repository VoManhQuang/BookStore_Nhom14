import React, { useEffect, useState } from "react";
import axios from "axios";
import getBaseUrl from "../../../utils/baseUrl";
import {
  FiUsers,
  FiTrash2,
  FiSearch,
  FiUserCheck,
  FiShield,
  // [THÊM MỚI] Import icons
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import { useAuth } from "../../../context/AuthContext";

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const currentUser = useAuth();

  // --- [THÊM MỚI] START: State cho phân trang ---
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 7;
  // --- END ---

  useEffect(() => {
    // ... Giữ nguyên code fetchUsers ...
    const fetchUsers = async () => {
      try {
        const response = await axios.get(`${getBaseUrl()}/api/auth`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
        });
        setUsers(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Lỗi tải users", error);
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  // --- [THÊM MỚI] Reset trang về 1 khi tìm kiếm ---
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const handleDeleteUser = async (id) => {
    // ... Giữ nguyên code xóa ...
    if (currentUser && currentUser._id === id) {
      alert("Không thể xóa!");
      return;
    }
    if (window.confirm("Bạn có chắc chắn muốn xóa người dùng này không?")) {
      try {
        await axios.delete(`${getBaseUrl()}/api/auth/${id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        setUsers(users.filter((user) => user._id !== id));
        alert("Xóa thành công!");
      } catch (error) {
        console.error(error);
        alert("Xóa thất bại!");
      }
    }
  };

  const filteredUsers = users.filter(
    (user) =>
      user?.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user?.username?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // --- [THÊM MỚI] START: Cắt mảng (Slice) từ filteredUsers ---
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };
  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };
  // --- END ---

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen text-indigo-600 font-medium">
        Đang tải danh sách người dùng...
      </div>
    );

  return (
    <section className="bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* ... Giữ nguyên phần Header (Thống kê & Search) ... */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          {/* ... code thống kê users ... */}
          <h2 className="text-3xl font-bold text-gray-800">
            Quản lý người dùng
          </h2>
          {/* ... */}
        </div>

        <div className="bg-white p-4 rounded-t-xl border-b border-gray-200 flex justify-between items-center shadow-sm">
          {/* ... code ô input search ... */}
          <div className="relative w-full max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiSearch className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Tìm kiếm theo email hoặc tên..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="bg-white shadow-lg rounded-b-xl overflow-hidden border border-t-0 border-gray-200">
          <table className="min-w-full leading-normal">
            <thead>
              {/* ... Giữ nguyên thead ... */}
              <tr>
                <th className="px-6 py-4 bg-gray-50 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Người dùng
                </th>
                <th className="px-6 py-4 bg-gray-50 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Vai trò
                </th>
                <th className="px-6 py-4 bg-gray-50 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Trạng thái mua hàng
                </th>
                <th className="px-6 py-4 bg-gray-50 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Hành động
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {/* [SỬA] Đổi filteredUsers.map -> currentUsers.map */}
              {currentUsers.length > 0 ? (
                currentUsers.map((user) => (
                  <tr
                    key={user._id}
                    className="hover:bg-gray-50 transition-colors duration-200"
                  >
                    {/* ... Giữ nguyên nội dung từng dòng ... */}
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 w-10 h-10">
                          <img
                            className="w-full h-full rounded-full border border-gray-200"
                            src={
                              user.photoURL ||
                              `https://ui-avatars.com/api/?name=${
                                user.username || user.email
                              }&background=random&color=fff`
                            }
                            alt=""
                          />
                        </div>
                        <div className="ml-4">
                          <p className="text-sm font-semibold text-gray-900">
                            {user.username || "No Name"}
                          </p>
                          <p className="text-xs text-gray-500">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          user.role === "admin"
                            ? "bg-purple-100 text-purple-800 border border-purple-200"
                            : "bg-blue-100 text-blue-800 border border-blue-200"
                        }`}
                      >
                        {user.role === "admin" ? (
                          <span className="flex items-center gap-1">
                            <FiShield size={10} /> Admin
                          </span>
                        ) : (
                          "User"
                        )}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      {user.hasOrders ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-green-100 text-green-800">
                          <FiUserCheck className="mr-1" /> Đã mua (
                          {user.totalOrders})
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-gray-100 text-gray-500">
                          Chưa mua hàng
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {user.role === "admin" ? (
                        <button
                          disabled
                          className="text-gray-300 cursor-not-allowed p-2"
                          title="Không thể xóa Admin"
                        >
                          <FiTrash2 size={18} />
                        </button>
                      ) : (
                        <button
                          onClick={() => handleDeleteUser(user._id)}
                          className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-full transition-all duration-200"
                          title="Xóa người dùng"
                        >
                          <FiTrash2 size={18} />
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="4"
                    className="px-6 py-8 text-center text-gray-500"
                  >
                    Không tìm thấy người dùng nào phù hợp.
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {/* --- [THÊM MỚI] START: PAGINATION FOOTER --- */}
          <div className="px-5 py-4 bg-white border-t border-gray-200 flex flex-col xs:flex-row items-center justify-between">
            <span className="text-xs xs:text-sm text-gray-600 mb-2 xs:mb-0">
              Hiển thị {currentUsers.length > 0 ? indexOfFirstItem + 1 : 0} đến{" "}
              {Math.min(indexOfLastItem, filteredUsers.length)} trong tổng số{" "}
              {filteredUsers.length} kết quả
            </span>

            <div className="inline-flex mt-2 xs:mt-0 gap-1">
              <button
                onClick={handlePrev}
                disabled={currentPage === 1}
                className={`px-3 py-1 rounded border text-sm font-medium transition-colors
                        ${
                          currentPage === 1
                            ? "bg-gray-100 text-gray-400 cursor-not-allowed border-gray-200"
                            : "bg-white text-gray-700 hover:bg-gray-50 border-gray-300"
                        }`}
              >
                <FiChevronLeft className="inline-block" />
              </button>

              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => paginate(i + 1)}
                  className={`px-3 py-1 rounded border text-sm font-medium transition-colors
                            ${
                              currentPage === i + 1
                                ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                                : "bg-white text-gray-700 hover:bg-gray-50 border-gray-300"
                            }`}
                >
                  {i + 1}
                </button>
              ))}

              <button
                onClick={handleNext}
                disabled={currentPage === totalPages || totalPages === 0}
                className={`px-3 py-1 rounded border text-sm font-medium transition-colors
                        ${
                          currentPage === totalPages || totalPages === 0
                            ? "bg-gray-100 text-gray-400 cursor-not-allowed border-gray-200"
                            : "bg-white text-gray-700 hover:bg-gray-50 border-gray-300"
                        }`}
              >
                <FiChevronRight className="inline-block" />
              </button>
            </div>
          </div>
          {/* --- END: PAGINATION FOOTER --- */}
        </div>
      </div>
    </section>
  );
};

export default ManageUsers;
