const Menu = require("../models/menu");
const catchAsync = require("../middlewares/catchAsyncErrors");

exports.getMenus = catchAsync(async (req, res) => {
  const menus = await Menu.find({ restaurant: req.params.storeId })
    .populate({ path: "menu.items" });
  res.status(200).json({ status: "success", data: menus });
});

exports.createMenu = catchAsync(async (req, res) => {
  req.body.restaurant = req.params.storeId;
  const menu = await Menu.create(req.body);
  res.status(201).json({ status: "success", data: menu });
});

exports.addItemToMenu = catchAsync(async (req, res) => {
  const { category, foodItemId } = req.body;
  const menu = await Menu.findById(req.params.menuId);
  const section = menu.menu.find((m) => m.category === category);
  if (section) section.items.push(foodItemId);
  await menu.save();
  const populated = await menu.populate("menu.items");
  res.status(200).json({ status: "success", data: populated });
});

exports.deleteMenuCategory = catchAsync(async (req, res) => {
  const menu = await Menu.findById(req.params.menuId);
  menu.menu = menu.menu.filter((m) => m._id.toString() !== req.params.catId);
  await menu.save();
  res.status(200).json({ status: "success", message: "Category deleted" });
});