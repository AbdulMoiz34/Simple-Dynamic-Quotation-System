import { useState } from 'react';
import { Table, Button, Tag, Space } from 'antd';
import { MdEdit, MdDeleteOutline, MdShare } from 'react-icons/md';

export default function Dashboard() {
    const [tableData] = useState([
        { id: 1, clientName: 'Smith Jones', date: 'Jan.02.2025', amount: 230, status: 'Sent' },
        { id: 2, clientName: 'Victoria Roy', date: 'Feb.05.2025', amount: 340, status: 'Sent' },
        { id: 3, clientName: 'Liam James', date: 'Feb.06.2025', amount: 550, status: 'Sent' },
        { id: 4, clientName: 'David Liam', date: 'Feb.07.2025', amount: 666, status: 'Sent' },
        { id: 5, clientName: 'Robert Kevin', date: 'Feb.08.2025', amount: 800, status: 'Sent' },
        { id: 6, clientName: 'Michael Roy', date: 'Feb.09.2025', amount: 1200, status: 'Sent' },
        { id: 7, clientName: 'Lucas Roy', date: 'Feb.10.2025', amount: 1400, status: 'Sent' },
    ]);

    const StatCard = ({ icon, title, value, change }) => (
        <div className="bg-white rounded-lg border border-gray-200 p-6 flex-1">
            <div className="flex items-start justify-between mb-4">
                <h3 className="text-gray-600 text-sm font-medium">{title}</h3>
                <div className="text-blue-500 text-xl">{icon}</div>
            </div>
            <div className="mb-3">
                <p className="text-3xl font-bold text-gray-900">{value}</p>
            </div>
            <div className="text-green-600 text-xs font-medium">
                ↑ {change} vs last week
            </div>
        </div>
    );

    const columns = [
        {
            title: '#',
            dataIndex: 'id',
            key: 'id',
            width: 50,
        },
        {
            title: 'Clients Name',
            dataIndex: 'clientName',
            key: 'clientName',
            width: 150,
        },
        {
            title: 'Date',
            dataIndex: 'date',
            key: 'date',
            width: 130,
        },
        {
            title: 'Total Amount',
            dataIndex: 'amount',
            key: 'amount',
            width: 120,
            render: (amount) => `$${amount}`,
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            width: 100,
            render: (status) => <Tag color="green">{status}</Tag>,
        },
        {
            title: 'Action',
            key: 'action',
            width: 150,
            render: (_, record) => (
                <Space size="small">
                    <Button
                        type="text"
                        size="small"
                        icon={<MdEdit className="text-blue-500" size={18} />}
                        className="hover:bg-blue-50"
                    />
                    <Button
                        type="text"
                        size="small"
                        icon={<MdDeleteOutline className="text-red-500" size={18} />}
                        className="hover:bg-red-50"
                    />
                    <Button
                        type="text"
                        size="small"
                        icon={<MdShare className="text-gray-600" size={18} />}
                        className="hover:bg-gray-100"
                    />
                </Space>
            ),
        },
    ];

    return (
        <div className="flex-1 bg-gray-50 p-8">
            {/* Welcome Section */}
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-gray-900 mb-2">
                    Welcome Martin Brown, <span className="text-4xl">👋</span>
                </h1>
            </div>

            {/* Stats Cards */}
            <div className="flex gap-6 mb-8">
                <StatCard
                    icon="📋"
                    title="Total Quotation"
                    value="12"
                    change="+2%"
                />
                <StatCard
                    icon="⏳"
                    title="Pending Quotation"
                    value="25%"
                    change="+2%"
                />
                <StatCard
                    icon="👥"
                    title="New Clients"
                    value="230"
                    change="+24%"
                />
            </div>

            {/* Recent Quotation Table */}
            <div className="bg-white rounded-lg border border-gray-200">
                <div className="px-6 py-4 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-semibold text-gray-900">Recent Quotation</h2>
                        <Button type="link" className="text-blue-600 p-0">
                            View all
                        </Button>
                    </div>
                </div>
                <Table
                    columns={columns}
                    dataSource={tableData}
                    pagination={false}
                    rowKey="id"
                    className="custom-table"
                    bordered={false}
                />
            </div>

            <style jsx>{`
        :global(.custom-table .ant-table-thead > tr > th) {
          background-color: transparent;
          border-bottom: 1px solid #e5e7eb;
          color: #374151;
          font-weight: 600;
          font-size: 14px;
        }
        :global(.custom-table .ant-table-tbody > tr > td) {
          border-bottom: 1px solid #e5e7eb;
        }
        :global(.custom-table .ant-table-tbody > tr:hover > td) {
          background-color: #f9fafb;
        }
      `}</style>
        </div>
    );
}