import React, { useState } from 'react';
import { Table, Button, Tag, Input, Checkbox, Avatar, Pagination, Space, Dropdown } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { MdMoreVert } from 'react-icons/md';
import AddUserModal from '../../components/AddUserModal';

const usersData = [
    {
        id: 1,
        name: 'Florence Shaw',
        email: 'florencesha@gmail.com',
        avatar: '👩‍💼',
        lastActive: 'Jan.02.2023',
        dateAdded: 'Jan.02.2022',
    },
    {
        id: 2,
        name: 'Jhon Maverick Sins',
        email: 'jhonmaverick09@gmail.com',
        avatar: '👨‍💼',
        lastActive: 'Feb.09.2023',
        dateAdded: 'Feb.09.2022',
    },
    {
        id: 3,
        name: 'Smith Jones',
        email: 'smithjones99@gmail.com',
        avatar: '👨‍💼',
        lastActive: 'Feb.20.2023',
        dateAdded: 'Feb.20.2022',
    },
    {
        id: 4,
        name: 'Tremblay Morton Singh',
        email: 'tremblaymortonsingh@outlook.com',
        avatar: '👨‍💼',
        lastActive: 'March.02.2024',
        dateAdded: 'March.02.2023',
    },
    {
        id: 5,
        name: 'Gagnon Martin',
        email: 'gagnonmartin@gmail.com',
        avatar: '👨‍💼',
        lastActive: 'April.04.2024',
        dateAdded: 'April.04.2023',
    },
    {
        id: 6,
        name: 'Amelia Margaret',
        email: 'ameliamargaret@yahoo.com',
        avatar: '👩‍💼',
        lastActive: 'July.18.2024',
        dateAdded: 'July.18.2023',
    },
    {
        id: 7,
        name: "Evans O'Ryan",
        email: 'evansaryan@outlook.com',
        avatar: '👨‍💼',
        lastActive: 'Dec.30.2024',
        dateAdded: 'Dec.02.2023',
    },
    {
        id: 8,
        name: 'William Damian',
        email: 'williamdamian@gmail.com',
        avatar: '👨‍💼',
        lastActive: 'Jan.02.2025',
        dateAdded: 'Jan.02.2024',
    },
    {
        id: 9,
        name: 'Isabella Victoria',
        email: 'isabellavictoria@gmail.com',
        avatar: '👩‍💼',
        lastActive: 'Feb.17.2025',
        dateAdded: 'Feb.17.2024',
    },
];

const menuItems = [
    {
        key: '1',
        label: 'Edit',
    },
    {
        key: '2',
        label: 'Delete',
    },
    {
        key: '3',
        label: 'View Profile',
    },
];

export default function UserManagement() {
    const [selectedRows, setSelectedRows] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState('');

    const columns = [
        {
            title: (
                <Checkbox
                    onChange={(e) => {
                        if (e.target.checked) {
                            setSelectedRows(usersData.map(u => u.id));
                        } else {
                            setSelectedRows([]);
                        }
                    }}
                    checked={selectedRows.length === usersData.length}
                    indeterminate={selectedRows.length > 0 && selectedRows.length < usersData.length}
                />
            ),
            key: 'checkbox',
            width: 50,
            render: (_, record) => (
                <Checkbox
                    onChange={(e) => {
                        if (e.target.checked) {
                            setSelectedRows([...selectedRows, record.id]);
                        } else {
                            setSelectedRows(selectedRows.filter(id => id !== record.id));
                        }
                    }}
                    checked={selectedRows.includes(record.id)}
                />
            ),
        },
        {
            title: 'User name',
            key: 'username',
            width: 250,
            render: (_, record) => (
                <div className="flex items-center gap-3">
                    <div className="text-2xl">{record.avatar}</div>
                    <div>
                        <p className="font-medium text-gray-900">{record.name}</p>
                        <p className="text-sm text-gray-500">{record.email}</p>
                    </div>
                </div>
            ),
        },
        {
            title: 'Access',
            key: 'access',
            width: 300,
            render: () => (
                <div className="flex gap-2">
                    <Tag color="blue">Data export</Tag>
                    <Tag color="purple">Data import</Tag>
                </div>
            ),
        },
        {
            title: 'Last active',
            dataIndex: 'lastActive',
            key: 'lastActive',
            width: 150,
            sorter: true,
        },
        {
            title: 'Date added',
            dataIndex: 'dateAdded',
            key: 'dateAdded',
            width: 150,
        },
        {
            title: '',
            key: 'action',
            width: 60,
            render: () => (
                <Dropdown menu={{ items: menuItems }} placement="bottomRight">
                    <Button
                        type="text"
                        size="small"
                        icon={<MdMoreVert size={18} className="text-gray-600" />}
                        className="hover:bg-gray-100"
                    />
                </Dropdown>
            ),
        },
    ];

    return (
        <div className="flex-1 bg-gray-50 p-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">User Management</h1>
                <p className="text-gray-600">Manage your team member and there account permission</p>
            </div>

            {/* Controls Section */}
            <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
                <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <span className="text-gray-900 font-semibold text-lg">All Users</span>
                        <span className="text-gray-500 font-medium">2000</span>
                    </div>
                    <div className="flex gap-3 ml-auto">
                        <Input
                            placeholder="Search..."
                            prefix={<SearchOutlined />}
                            className="w-64"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{ borderRadius: '6px' }}
                        />
                        <AddUserModal />
                        {/* <Button
                            type="primary"
                            className="bg-gray-900 hover:bg-gray-800 border-none"
                            onClick={() => { }}
                        >
                            + Add User
                        </Button> */}
                    </div>
                </div>
            </div>

            {/* Table Section */}
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <Table
                    columns={columns}
                    dataSource={usersData}
                    pagination={false}
                    rowKey="id"
                    className="custom-user-table"
                    bordered={false}
                />

                {/* Pagination */}
                <div className="flex justify-center items-center gap-2 py-6 border-t border-gray-200">
                    <Pagination
                        current={currentPage}
                        total={200}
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