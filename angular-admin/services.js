angular.module('adminApp')
  .service('ProductService', ['$http', function($http) {
    const apiUrl = 'http://13.233.61.49:3000/products';

    this.addProduct = function(product) {
      return $http.post(apiUrl, product);
    };

    this.getProducts = function(group) {
      return $http.get(apiUrl, { params: { group: group } });
    };

    this.getAllProducts = function() {
      return $http.get('http://13.233.61.49:3000/products/all');
    };
  }]);
