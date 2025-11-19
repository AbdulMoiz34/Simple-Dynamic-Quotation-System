import React, { useState } from 'react';
import { Table, Button, Tag, Input, Select, Space, Pagination } from 'antd';
import { FilterOutlined, SearchOutlined, CloseOutlined } from '@ant-design/icons';
import { MdArrowDownward } from 'react-icons/md';
import AddUserModal from '../../components/AddUserModal';

export default function ClientList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState([
    { type: 'client', value: 'Smith Jones', label: 'Clients: Smith Jones' },
    { type: 'status', value: 'Approved', label: 'Status: Approved' },
  ]);

  const clientsData = [
    {
      id: 1,
      clientName: 'James Carter',
      companyName: 'Granite Solutions',
      phoneNumber: '+1 202 555 0143',
      status: 'Approved',
      date: '11-02-2025',
      amount: '$100',
    },
    {
      id: 2,
      clientName: 'James Carter',
      companyName: 'Granite Solutions',
      phoneNumber: '+1 202 555 0143',
      status: 'Rejected',
      date: '11-02-2025',
      amount: '$100',
    },
    {
      id: 3,
      clientName: 'James Carter',
      companyName: 'Granite Solutions',
      phoneNumber: '+1 202 555 0143',
      status: 'Approved',
      date: '11-02-2025',
      amount: '$100',
    },
    {
      id: 4,
      clientName: 'James Carter',
      companyName: 'Granite Solutions',
      phoneNumber: '+1 202 555 0143',
      status: 'Rejected',
      date: '11-02-2025',
      amount: '$100',
    },
    {
      id: 5,
      clientName: 'James Carter',
      companyName: 'Granite Solutions',
      phoneNumber: '+1 202 555 0143',
      status: 'Approved',
      date: '11-02-2025',
      amount: '$100',
    },
    {
      id: 6,
      clientName: 'James Carter',
      companyName: 'Granite Solutions',
      phoneNumber: '+1 202 555 0143',
      status: 'Rejected',
      date: '11-02-2025',
      amount: '$100',
    },
    {
      id: 7,
      clientName: 'James Carter',
      companyName: 'Granite Solutions',
      phoneNumber: '+1 202 555 0143',
      status: 'Approved',
      date: '11-02-2025',
      amount: '$100',
    },
    {
      id: 8,
      clientName: 'James Carter',
      companyName: 'Granite Solutions',
      phoneNumber: '+1 202 555 0143',
      status: 'Approved',
      date: '11-02-2025',
      amount: '$100',
    },
  ];

  const StatCard = ({ icon, title, value, change, changeColor = 'green' }) => (
    <div className="bg-white rounded-lg border border-gray-200 p-6 flex-1">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-gray-600 text-sm font-medium">{title}</h3>
        <div className="text-2xl">{icon}</div>
      </div>
      <div className="mb-3">
        <p className="text-4xl font-bold text-gray-900">{value}</p>
      </div>
      <div className={`text-${changeColor}-600 text-xs font-medium`}>
        ↑ {change} vs last week
      </div>
    </div>
  );

  const handleRemoveFilter = (index) => {
    setFilters(filters.filter((_, i) => i !== index));
  };

  const columns = [
    {
      title: 'Client Name',
      dataIndex: 'clientName',
      key: 'clientName',
      width: 150,
    },
    {
      title: 'Company name',
      dataIndex: 'companyName',
      key: 'companyName',
      width: 180,
    },
    {
      title: 'Phone Number',
      dataIndex: 'phoneNumber',
      key: 'phoneNumber',
      width: 160,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (status) => (
        <Tag
          color={status === 'Approved' ? 'green' : 'red'}
          style={{
            borderRadius: '6px',
            padding: '4px 12px',
            fontSize: '12px',
            fontWeight: '500',
          }}
        >
          {status}
        </Tag>
      ),
    },
    {
      title: 'Date',
      dataIndex: 'date',
      key: 'date',
      width: 130,
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
      width: 120,
    },
  ];

  return (
    <div className="flex-1 bg-gray-50 p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Client List</h1>
        <p className="text-gray-600">Manage and track all your clients</p>
      </div>

      {/* Stats Cards */}
      <div className="flex gap-6 mb-8">
        <StatCard
          icon="👥"
          title="Total Clients"
          value="05"
          change="+2%"
        />
        <StatCard
          icon="✓"
          title="Approved Quotation"
          value="05"
          change="+2%"
        />
        <StatCard
          icon="✕"
          title="Reject Quotation"
          value="01"
          change="+2%"
          changeColor="red"
        />
        <StatCard
          icon="💰"
          title="Total Value"
          value="$99"
          change="+2%"
        />
      </div>

      {/* Filter and Search Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <div className="flex items-center gap-3 mb-4">
          <Button
            icon={<FilterOutlined />}
            className="border-gray-300 text-gray-700"
          >
            Filter
          </Button>

          {filters.map((filter, index) => (
            <div
              key={index}
              className="flex items-center gap-2 px-3 py-1 bg-gray-100 border border-gray-300 rounded-lg"
            >
              <span className="text-sm text-gray-700">{filter.label}</span>
              <button
                onClick={() => handleRemoveFilter(index)}
                className="text-gray-500 hover:text-gray-700"
              >
                <CloseOutlined size={14} />
              </button>
            </div>
          ))}

          <Input
            placeholder="Search..."
            prefix={<SearchOutlined />}
            className="ml-auto w-48"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ borderRadius: '6px' }}
          />
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <Table
          columns={columns}
          dataSource={clientsData}
          pagination={false}
          rowKey="id"
          className="custom-client-table"
          bordered={false}
        />

        {/* Pagination and Results */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Show</span>
            <Select
              defaultValue="10"
              style={{ width: 60 }}
              options={[
                { label: '10', value: '10' },
                { label: '20', value: '20' },
                { label: '50', value: '50' },
              ]}
            />
            <span className="text-sm text-gray-600">of 800 Result</span>
            <Button type="link" className="text-blue-600 p-0">
              See More
            </Button>
          </div>

          <Pagination
            current={currentPage}
            total={80}
            pageSize={10}
            onChange={setCurrentPage}
            showSizeChanger={false}
            simple
          />
        </div>
      </div>
    </div>
  );
}