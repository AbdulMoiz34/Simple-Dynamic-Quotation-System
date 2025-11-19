import { useState, useMemo } from "react";
import { useForm, Controller } from "react-hook-form";
import {
    DatePicker,
    Select,
    Input,
    Button,
    Steps,
    message,
    Card,
} from "antd";
import {
    FiEye,
    FiSave,
    FiSend,
    FiChevronRight,
    FiCalendar,
    FiChevronLeft
} from "react-icons/fi";
import dayjs from "dayjs";
import { LuEyeClosed } from "react-icons/lu";
import logo from "../../assets/logo.png";


const { TextArea } = Input;
const { Option } = Select;

const NewInvoiceForm = () => {
    const [activeStep, setActiveStep] = useState(0);
    const [showPreview, setShowPreview] = useState(true);

    // React Hook Form setup
    const { control, handleSubmit, watch, formState: { errors } } = useForm({
        defaultValues: {
            // Customer Details
            customerName: "Brown Martin",
            companyName: "Digital Thermal",
            deliveryAddress: "901 Bagby, between McKinney and Walker, Houston",
            city: "Houston",
            state: "Texas",
            postalCode: "77002",
            email: "thomasshelby@gmail.com",
            phoneNumber: "+1-281-658-5421",
            specialInstruction: "",

            // Order Sources
            orderSource: "Website",
            orderDate: dayjs(),
            issueDate: dayjs(),
            dueDate: dayjs().add(10, "day"),
            paymentMethod: "Cheque",
            advance: "30% Mandatory",
            termsCondition: "",

            // Add Product
            productName: "Mixing Paddles",
            category: "Construction",
            unitMeasure: "Pcs",
            quantity: "15",
            cityProduct: "Houston",
            phoneNumberProduct: "+1-281-658-5421",
            unitPrice: "15.00",
            discountApplied: "8",
            taxApplied: "2"
        }
    });

    const [products] = useState([
        { id: 1, name: "Gas torch", quantity: "60pcs", unitPrice: "40.00", discount: "6%", tax: "2%" },
        { id: 2, name: "Scrapers", quantity: "45pcs", unitPrice: "25.00", discount: "8%", tax: "2%" },
        { id: 3, name: "Sealant guns", quantity: "30pcs", unitPrice: "50.00", discount: "5%", tax: "3%" },
        { id: 4, name: "Heat gun", quantity: "80pcs", unitPrice: "60.00", discount: "9%", tax: "4%" },
        { id: 5, name: "Mixing paddles", quantity: "15pcs", unitPrice: "15.00", discount: "8%", tax: "2%" }
    ]);

    // Calculate totals
    const calculations = useMemo(() => {
        const subtotal = products.reduce((acc, p) => {
            const price = parseFloat(p.unitPrice) || 0;
            const qty = parseInt(p.quantity) || 0;
            return acc + (price * qty);
        }, 0);

        const totalDiscount = products.reduce((acc, p) => {
            const price = parseFloat(p.unitPrice) || 0;
            const qty = parseInt(p.quantity) || 0;
            const discount = parseFloat(p.discount) || 0;
            return acc + ((price * qty * discount) / 100);
        }, 0);

        const afterDiscount = subtotal - totalDiscount;

        const totalTax = products.reduce((acc, p) => {
            const price = parseFloat(p.unitPrice) || 0;
            const qty = parseInt(p.quantity) || 0;
            const discount = parseFloat(p.discount) || 0;
            const tax = parseFloat(p.tax) || 0;
            const afterDiscountPrice = price * qty * (1 - discount / 100);
            return acc + ((afterDiscountPrice * tax) / 100);
        }, 0);

        const grandTotal = afterDiscount + totalTax;
        const discountPercentage = (totalDiscount / subtotal) * 100;
        const taxPercentage = (totalTax / afterDiscount) * 100;

        return {
            subtotal: subtotal.toFixed(2),
            totalDiscount: totalDiscount.toFixed(2),
            discountPercentage: discountPercentage.toFixed(0),
            totalTax: totalTax.toFixed(2),
            taxPercentage: taxPercentage.toFixed(0),
            grandTotal: grandTotal.toFixed(2)
        };
    }, [products]);

    const steps = [
        { title: "Customer Details", key: "customer" },
        { title: "Order Sources", key: "order" },
        { title: "Add Product", key: "product" },
        { title: "Price Summary", key: "price" }
    ];

    const handleNext = () => {
        if (activeStep < steps.length - 1) {
            setActiveStep(activeStep + 1);
        }
    };

    const handleBack = () => {
        if (activeStep > 0) {
            setActiveStep(activeStep - 1);
        }
    };

    const onSubmit = (data) => {
        console.log("Form Data:", data);
        message.success("Invoice created successfully!");
    };

    const handleSaveDraft = () => {
        const formData = watch();
        console.log("Draft saved:", formData);
        message.info("Draft saved successfully!");
    };

    const handleSendInvoice = () => {
        handleSubmit(onSubmit)();
    };

    // Render Customer Details
    const renderCustomerDetails = () => (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Customer Name <span className="text-red-500">*</span>
                    </label>
                    <Controller
                        name="customerName"
                        control={control}
                        rules={{ required: "Customer name is required" }}
                        render={({ field }) => (
                            <Input
                                {...field}
                                size="large"
                                placeholder="Enter customer name"
                                status={errors.customerName ? "error" : ""}
                            />
                        )}
                    />
                    {errors.customerName && (
                        <p className="text-red-500 text-xs mt-1">{errors.customerName.message}</p>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Company Name
                    </label>
                    <Controller
                        name="companyName"
                        control={control}
                        render={({ field }) => (
                            <Input {...field} size="large" placeholder="Enter company name" />
                        )}
                    />
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Delivery Address <span className="text-red-500">*</span>
                </label>
                <Controller
                    name="deliveryAddress"
                    control={control}
                    rules={{ required: "Delivery address is required" }}
                    render={({ field }) => (
                        <Input
                            {...field}
                            size="large"
                            placeholder="Enter delivery address"
                            status={errors.deliveryAddress ? "error" : ""}
                        />
                    )}
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                    <Controller
                        name="city"
                        control={control}
                        render={({ field }) => (
                            <Select {...field} size="large" className="w-full">
                                <Option value="Houston">Houston</Option>
                                <Option value="Dallas">Dallas</Option>
                                <Option value="Austin">Austin</Option>
                                <Option value="San Antonio">San Antonio</Option>
                            </Select>
                        )}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
                    <Controller
                        name="state"
                        control={control}
                        render={({ field }) => (
                            <Select {...field} size="large" className="w-full">
                                <Option value="Texas">Texas</Option>
                                <Option value="California">California</Option>
                                <Option value="New York">New York</Option>
                                <Option value="Florida">Florida</Option>
                            </Select>
                        )}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Postal Code</label>
                    <Controller
                        name="postalCode"
                        control={control}
                        render={({ field }) => (
                            <Select {...field} size="large" className="w-full">
                                <Option value="77002">77002</Option>
                                <Option value="77001">77001</Option>
                                <Option value="77003">77003</Option>
                            </Select>
                        )}
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email <span className="text-red-500">*</span>
                    </label>
                    <Controller
                        name="email"
                        control={control}
                        rules={{
                            required: "Email is required",
                            pattern: {
                                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                message: "Invalid email address"
                            }
                        }}
                        render={({ field }) => (
                            <Input
                                {...field}
                                type="email"
                                size="large"
                                placeholder="Enter email address"
                                status={errors.email ? "error" : ""}
                            />
                        )}
                    />
                    {errors.email && (
                        <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number <span className="text-red-500">*</span>
                    </label>
                    <Controller
                        name="phoneNumber"
                        control={control}
                        rules={{ required: "Phone number is required" }}
                        render={({ field }) => (
                            <Input
                                {...field}
                                size="large"
                                placeholder="Enter phone number"
                                status={errors.phoneNumber ? "error" : ""}
                            />
                        )}
                    />
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Special Instruction
                </label>
                <Controller
                    name="specialInstruction"
                    control={control}
                    render={({ field }) => (
                        <TextArea
                            {...field}
                            rows={3}
                            placeholder="Type special note"
                        />
                    )}
                />
            </div>
        </div>
    );

    // Render Order Sources
    const renderOrderSources = () => (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Order Sources</label>
                    <Controller
                        name="orderSource"
                        control={control}
                        render={({ field }) => (
                            <Select {...field} size="large" className="w-full">
                                <Option value="Website">Website</Option>
                                <Option value="Phone">Phone</Option>
                                <Option value="Email">Email</Option>
                                <Option value="In Person">In Person</Option>
                            </Select>
                        )}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Order Date</label>
                    <Controller
                        name="orderDate"
                        control={control}
                        render={({ field }) => (
                            <DatePicker
                                {...field}
                                size="large"
                                className="w-full"
                                format="MMM DD, YYYY"
                                suffixIcon={<FiCalendar />}
                            />
                        )}
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Issue Date</label>
                    <Controller
                        name="issueDate"
                        control={control}
                        render={({ field }) => (
                            <DatePicker
                                {...field}
                                size="large"
                                className="w-full"
                                format="MMM DD, YYYY"
                                suffixIcon={<FiCalendar />}
                            />
                        )}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Due Date</label>
                    <Controller
                        name="dueDate"
                        control={control}
                        render={({ field }) => (
                            <DatePicker
                                {...field}
                                size="large"
                                className="w-full"
                                format="MMM DD, YYYY"
                                suffixIcon={<FiCalendar />}
                            />
                        )}
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
                    <Controller
                        name="paymentMethod"
                        control={control}
                        render={({ field }) => (
                            <Select {...field} size="large" className="w-full">
                                <Option value="Cheque">Cheque</Option>
                                <Option value="Cash">Cash</Option>
                                <Option value="Bank Transfer">Bank Transfer</Option>
                                <Option value="Credit Card">Credit Card</Option>
                                <Option value="PayPal">PayPal</Option>
                            </Select>
                        )}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Advance</label>
                    <Controller
                        name="advance"
                        control={control}
                        render={({ field }) => (
                            <Input {...field} size="large" placeholder="e.g., 30% Mandatory" />
                        )}
                    />
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Terms & Condition
                </label>
                <Controller
                    name="termsCondition"
                    control={control}
                    render={({ field }) => (
                        <TextArea
                            {...field}
                            rows={4}
                            placeholder="Type special note or terms and conditions"
                        />
                    )}
                />
            </div>
        </div>
    );

    // Render Add Product
    const renderAddProduct = () => (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Product Name</label>
                    <Controller
                        name="productName"
                        control={control}
                        render={({ field }) => (
                            <Input {...field} size="large" placeholder="Enter product name" />
                        )}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                    <Controller
                        name="category"
                        control={control}
                        render={({ field }) => (
                            <Select {...field} size="large" className="w-full">
                                <Option value="Construction">Construction</Option>
                                <Option value="Tools">Tools</Option>
                                <Option value="Equipment">Equipment</Option>
                                <Option value="Materials">Materials</Option>
                            </Select>
                        )}
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Unit Measure</label>
                    <Controller
                        name="unitMeasure"
                        control={control}
                        render={({ field }) => (
                            <Select {...field} size="large" className="w-full">
                                <Option value="Pcs">Pcs</Option>
                                <Option value="Kg">Kg</Option>
                                <Option value="Liter">Liter</Option>
                                <Option value="Meter">Meter</Option>
                            </Select>
                        )}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                    <Controller
                        name="quantity"
                        control={control}
                        render={({ field }) => (
                            <Input {...field} type="number" size="large" placeholder="Enter quantity" />
                        )}
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Unit Price ($)</label>
                    <Controller
                        name="unitPrice"
                        control={control}
                        render={({ field }) => (
                            <Input
                                {...field}
                                type="number"
                                size="large"
                                placeholder="Enter unit price"
                                prefix="$"
                            />
                        )}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Discount (%)</label>
                    <Controller
                        name="discountApplied"
                        control={control}
                        render={({ field }) => (
                            <Input
                                {...field}
                                type="number"
                                size="large"
                                placeholder="Enter discount"
                                suffix="%"
                            />
                        )}
                    />
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tax Applied (%)</label>
                <Controller
                    name="taxApplied"
                    control={control}
                    render={({ field }) => (
                        <Input
                            {...field}
                            type="number"
                            size="large"
                            placeholder="Enter tax percentage"
                            suffix="%"
                        />
                    )}
                />
            </div>
        </div>
    );

    // Render Price Summary
    const renderPriceSummary = () => (
        <div className="space-y-6">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Calculated Summary</h3>

                <div className="space-y-3">
                    <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700">Sub Total:</span>
                        <span className="text-lg font-bold text-gray-900">${calculations.subtotal}</span>
                    </div>

                    <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700">Total Discount Applied:</span>
                        <div className="text-right">
                            <span className="text-lg font-bold text-green-600">${calculations.totalDiscount}</span>
                            <span className="text-xs text-gray-500 ml-2">({calculations.discountPercentage}%)</span>
                        </div>
                    </div>

                    <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700">Total Tax Applied:</span>
                        <div className="text-right">
                            <span className="text-lg font-bold text-orange-600">${calculations.totalTax}</span>
                            <span className="text-xs text-gray-500 ml-2">({calculations.taxPercentage}%)</span>
                        </div>
                    </div>

                    <div className="pt-4 border-t-2 border-blue-300">
                        <div className="flex justify-between items-center">
                            <span className="text-base font-bold text-gray-900">Grand Total:</span>
                            <span className="text-2xl font-bold text-blue-600">${calculations.grandTotal}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <p className="text-sm text-amber-800">
                    <strong>Note:</strong> These calculations are based on the products added in your invoice.
                    Review all details before submitting.
                </p>
            </div>
        </div>
    );

    // Render Preview
    const renderPreview = () => (
        <Card className="shadow-lg">
            {/* Invoice Header */}
            <div className="flex justify-between items-start mb-4">
                <img src={logo} alt="logo" />
                <div className="text-right">
                    <p className="text-sm text-gray-600 mb-1">19th Street, Mckinney Walker</p>
                    <p className="text-sm text-gray-600 mb-1">Jaddah</p>
                    <p className="text-sm text-gray-600">+1-0281-856-6521</p>
                </div>
            </div>

            {/* Invoice Details */}
            <div className="grid grid-cols-2 gap-4 mb-4 pb-8 border-b-2 border-blue-500">
                <div>
                    <p className="text-sm text-gray-600 mb-1">
                        <span className="font-semibold">Invoice Number:</span> INV-04568
                    </p>
                    <p className="text-sm text-gray-600 mb-1">
                        <span className="font-semibold">Date Issued:</span> {dayjs(watch("issueDate")).format("MMM DD, YYYY")}
                    </p>
                    <p className="text-sm text-gray-600 mb-1">
                        <span className="font-semibold">Due Date:</span> {dayjs(watch("dueDate")).format("MMM DD, YYYY")}
                    </p>
                </div>
                <div className="text-right">
                    <p className="text-sm text-gray-900 font-semibold mb-1">{watch("customerName")}</p>
                    <p className="text-sm text-gray-600 mb-1">{watch("email")}</p>
                    <p className="text-sm text-gray-600 mb-1">{watch("city")}, {watch("state")}</p>
                    <p className="text-sm text-gray-600">{watch("postalCode")}</p>
                </div>
            </div>

            {/* Project Description */}
            <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-900 mb-2">Project Description:</h3>
                <p className="text-sm text-gray-600">
                    Add a brief and consise description of the project, item, or service here.
                </p>
            </div>

            {/* Product Details Table */}
            <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-900 mb-4">Product Details</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-50">
                            <tr className="border-b border-gray-200">
                                <th className="text-left py-3 px-2 text-blue-600 font-medium">S.no</th>
                                <th className="text-left py-3 px-2 text-blue-600 font-medium">Product Name</th>
                                <th className="text-left py-3 px-2 text-blue-600 font-medium">Quantity</th>
                                <th className="text-left py-3 px-2 text-blue-600 font-medium">Unit Price</th>
                                <th className="text-left py-3 px-2 text-blue-600 font-medium">Discount %</th>
                                <th className="text-left py-3 px-2 text-blue-600 font-medium">Tax %</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((product) => (
                                <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50">
                                    <td className="py-3 px-2 text-gray-600">0{product.id}</td>
                                    <td className="py-3 px-2 text-gray-900 font-medium">{product.name}</td>
                                    <td className="py-3 px-2 text-gray-600">{product.quantity}</td>
                                    <td className="py-3 px-2 text-gray-600">${product.unitPrice}</td>
                                    <td className="py-3 px-2 text-gray-600">{product.discount}</td>
                                    <td className="py-3 px-2 text-gray-600">{product.tax}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Totals */}
            <div className="flex justify-end mb-8">
                <div className="w-72 space-y-2 text-sm bg-gray-50 p-4 rounded-lg">
                    <div className="flex justify-between">
                        <span className="text-gray-600">Subtotal</span>
                        <span className="font-semibold text-gray-900">${calculations.subtotal}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-600">Discount Applied</span>
                        <span className="font-semibold text-green-600">-${calculations.totalDiscount} ({calculations.discountPercentage}%)</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-600">Tax Applied</span>
                        <span className="font-semibold text-orange-600">+${calculations.totalTax} ({calculations.taxPercentage}%)</span>
                    </div>
                    <div className="flex justify-between pt-3 border-t-2 border-gray-300">
                        <span className="font-bold text-gray-900">Grand Total</span>
                        <span className="text-xl font-bold text-blue-600">${calculations.grandTotal}</span>
                    </div>
                </div>
            </div>

            {/* Terms & Conditions */}
            <div className="border-t-2 border-blue-500 pt-6">
                <h3 className="text-sm font-semibold text-gray-900 mb-2">Terms & Conditions:</h3>
                <p className="text-xs text-gray-600 mb-2">
                    Above information is not an invoice and only an estimate of goods/services.
                    Payment will be due prior to provision or delivery of goods/services.
                </p>
                <p className="text-xs font-semibold text-gray-900 mb-4">
                    Please Confirm Your Acceptance Of This Quote
                </p>
                <div className="text-right">
                    <p className="text-xs text-gray-600">Authorized Signature</p>
                    <div className="mt-2 h-12 border-b-2 border-gray-300 w-48 ml-auto"></div>
                </div>
            </div>
        </Card>
    );

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="bg-white border-b border-gray-200 px-6 py-4 shadow-sm sticky top-0 z-10">
                <div className="flex items-center justify-between">
                    <div>
                        <div>
                            <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                                <span>Invoices</span>
                                <FiChevronRight size={14} />
                                <span className="text-gray-900 font-medium">New Invoices</span>
                            </div>
                            <h1 className="text-3xl font-bold text-gray-900">New Invoice</h1>
                        </div>
                    </div>
                    <div className="flex items-center justify-end gap-3 mt-4">
                        <Button
                            className="bg-[#F9F9F9]! border-none!"
                            icon={showPreview ? <LuEyeClosed /> : <FiEye />}
                            onClick={() => setShowPreview(!showPreview)}
                        >
                            {showPreview ? "Hide Preview" : "Show Preview"}
                        </Button>
                        <Button
                            icon={<FiSave />}
                            onClick={handleSaveDraft}
                            className="bg-gray-800! text-white! hover:bg-gray-900! border-none!"
                        >
                            Save as Draft
                        </Button>
                        <Button
                            type="primary"
                            icon={<FiSend />}
                            onClick={handleSendInvoice}
                            size="large"
                            className="bg-[#F9F9F9]! text-black! border-none! shadow-none! hover:scale-110 duration-300!"
                        >
                            Send Invoice
                        </Button>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="p-6 ">

                <div className="flex gap-6">
                    {/* Form Section */}
                    <div className="flex-1 rounded-2xl border border-gray-200 p-6 shadow-sm">
                        <div className="flex gap-4">
                            {steps.map((step, idx) => <button
                                key={step.key}
                                onClick={() => setActiveStep(idx)} className={`${idx == activeStep ? "bg-[#DCEEFF]" : ""} rounded-xl text-[#007AFF] px-2 py-1 border-[#007AFF] border text-sm`}>{step.title}</button>)}
                        </div>
                        {/* Form Content */}
                        <form onSubmit={handleSubmit(onSubmit)} className="mb-8 mt-4">
                            {activeStep === 0 && renderCustomerDetails()}
                            {activeStep === 1 && renderOrderSources()}
                            {activeStep === 2 && renderAddProduct()}
                            {activeStep === 3 && renderPriceSummary()}
                        </form>

                        {/* Navigation Buttons */}
                        <div className="flex items-center gap-4">
                            <Button
                                icon={<FiChevronLeft />}
                                onClick={handleBack}
                                disabled={activeStep === 0}
                                size="large"
                                className="flex-1 bg-black! text-white! hover:opacity-75"
                            >
                                Back
                            </Button>

                            {activeStep < steps.length - 1 ? (
                                <Button
                                    type="primary"
                                    onClick={handleNext}
                                    size="large"
                                    className="flex-1 bg-black! text-white! hover:opacity-75"
                                >
                                    Next
                                    <FiChevronRight className="ml-2" />
                                </Button>
                            ) : (
                                <Button
                                    type="primary"
                                    onClick={handleSubmit(onSubmit)}
                                    size="large"
                                    className="flex-1 bg-black! text-white! hover:opacity-75"
                                >
                                    Submit
                                </Button>
                            )}
                        </div>
                    </div>

                    {/* Preview Section */}
                    {showPreview && (
                        <div className="flex-1 lg:sticky lg:top-24 h-fit">
                            {renderPreview()}
                        </div>
                    )}
                </div>
            </div>
        </div >
    );
};

export default NewInvoiceForm;