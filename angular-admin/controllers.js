angular.module('adminApp')
  .controller('ProductController', ['ProductService', function(ProductService) {
    const vm = this;

    vm.newProduct = {};
    vm.products = [];

    vm.addProduct = function() {
      ProductService.addProduct(vm.newProduct).then(response => {
        alert(response.data.message);
        vm.newProduct = {};
        vm.fetchProducts();       // Refresh the product list after adding
      }).catch(error => {
        alert('Failed to add product.');
      });
    };

    vm.fetchProducts = function() {
      // Fetch products for all groups, optionally iterate groups or select one
      // Here we fetch group1 products as example:
      ProductService.getProducts('group1').then(response => {
        vm.products = response.data;
      }).catch(error => {
        alert('Failed to fetch products.');
      });
    };

    vm.fetchAllProducts = function() {
  ProductService.getAllProducts().then(response => {
    vm.groupedProducts = response.data;
  }).catch(() => {
    alert('Failed to fetch products.');
  });
};


    // Initial fetch on load
    vm.fetchProducts();
  }]);
