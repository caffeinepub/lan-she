import Map "mo:core/Map";
import Text "mo:core/Text";
import Timer "mo:core/Timer";
import Float "mo:core/Float";
import Nat64 "mo:core/Nat64";
import Principal "mo:core/Principal";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Order "mo:core/Order";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  type ProductId = Nat64;

  public type Product = {
    id : ProductId;
    name : Text;
    description : Text;
    category : Text; // e.g., "dresses" | "tops" | "pants"
    sizes : [Text];
    colors : [Text];
    price : Float;
    images : [Text];
    dateAdded : Int;
    reviews : [Review];
  };

  let products = Map.empty<ProductId, Product>();

  public type UserProfile = {
    name : Text;
    wishlist : [ProductId];
  };

  public type Review = {
    principal : Principal;
    rating : Nat8; // 1-5
    reviewText : Text;
    timestamp : Int;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();
  var nextProductId = 1;

  public type ProductFilter = {
    categories : ?[Text];
    sizes : ?[Text];
    colors : ?[Text];
    priceMin : ?Float;
    priceMax : ?Float;
    sortBy : ?SortBy;
    sortDirection : SortDirection;
  };

  public type SortBy = {
    #price;
    #dateAdded;
    #name;
  };

  public type SortDirection = {
    #ascending;
    #descending;
  };

  module Product {
    public func compareByPriceAsc(p1 : Product, p2 : Product) : Order.Order {
      Float.compare(p1.price, p2.price);
    };
    public func compareByPriceDesc(p1 : Product, p2 : Product) : Order.Order {
      Float.compare(p2.price, p1.price);
    };
    public func compareByDateAddedAsc(p1 : Product, p2 : Product) : Order.Order {
      Int.compare(p1.dateAdded, p2.dateAdded);
    };
    public func compareByDateAddedDesc(p1 : Product, p2 : Product) : Order.Order {
      Int.compare(p2.dateAdded, p1.dateAdded);
    };
    public func compareByNameAsc(p1 : Product, p2 : Product) : Order.Order {
      Text.compare(p1.name, p2.name);
    };
    public func compareByNameDesc(p1 : Product, p2 : Product) : Order.Order {
      Text.compare(p2.name, p1.name);
    };
  };

  // User Profile Management Functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Product Management Functions (Admin Only)
  public shared ({ caller }) func addProduct(product : Product) : async ProductId {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };

    let id = Nat64.fromNat(nextProductId);
    nextProductId += 1;

    let newProduct : Product = {
      product with
      id;
      reviews = [];
    };
    products.add(id, newProduct);
    id;
  };

  public shared ({ caller }) func updateProduct(productId : ProductId, updatedProduct : Product) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };

    if (not products.containsKey(productId)) { Runtime.trap("Product does not exist") };

    let newProduct = {
      updatedProduct with
      id = productId;
      dateAdded = products.get(productId).unwrap().dateAdded;
    };
    products.add(productId, newProduct);
  };

  public shared ({ caller }) func deleteProduct(productId : ProductId) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };

    products.remove(productId);
  };

  // Public Product Query Functions (Accessible to all including guests)
  public query func getFilteredProducts(filter : ProductFilter) : async [Product] {
    let filtered = products.values().toArray().filter(
      func(p) {
        switch (filter.categories) {
          case (?categories) {
            categories.any(func(c) { Text.equal(p.category, c) });
          };
          case (null) { true };
        };
      }
    ).filter(
      func(p) {
        switch (filter.sizes) {
          case (?sizes) {
            let hasSize = sizes.any(func(s) { p.sizes.any(func(size) { Text.equal(size, s) }) });
            hasSize;
          };
          case (null) { true };
        };
      }
    ).filter(
      func(p) {
        switch (filter.colors) {
          case (?colors) {
            let hasColor = colors.any(func(c) { p.colors.any(func(color) { Text.equal(color, c) }) });
            hasColor;
          };
          case (null) { true };
        };
      }
    ).filter(
      func(p) {
        switch (filter.priceMin, filter.priceMax) {
          case (?min, ?max) { p.price >= min and p.price <= max };
          case (?min, null) { p.price >= min };
          case (null, ?max) { p.price <= max };
          case (null, null) { true };
        };
      }
    );

    switch (filter.sortBy) {
      case (?sortBy) {
        switch (sortBy) {
          case (#price) {
            filtered.sort(
              switch (filter.sortDirection) {
                case (#ascending) { Product.compareByPriceAsc };
                case (#descending) { Product.compareByPriceDesc };
              }
            );
          };
          case (#dateAdded) {
            filtered.sort(
              switch (filter.sortDirection) {
                case (#ascending) { Product.compareByDateAddedAsc };
                case (#descending) { Product.compareByDateAddedDesc };
              }
            );
          };
          case (#name) {
            filtered.sort(
              switch (filter.sortDirection) {
                case (#ascending) { Product.compareByNameAsc };
                case (#descending) { Product.compareByNameDesc };
              }
            );
          };
        };
      };
      case (null) { filtered };
    };
  };

  public query func getProductById(productId : ProductId) : async ?Product {
    products.get(productId);
  };

  public query func getAllProducts() : async [Product] {
    products.values().toArray();
  };

  public query func getReviews(productId : ProductId) : async [Review] {
    switch (products.get(productId)) {
      case (null) { [] };
      case (?product) { product.reviews };
    };
  };

  // Wishlist Functions (User Only)
  public shared ({ caller }) func toggleWishlist(productId : ProductId) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can manage wishlist");
    };

    let currentProfile = switch (userProfiles.get(caller)) {
      case (?profile) { profile };
      case (null) {
        {
          name = "";
          wishlist = [];
        };
      };
    };

    let currentWishlist = List.fromArray(currentProfile.wishlist);

    if (currentWishlist.contains(productId)) {
      let updatedWishlist = currentWishlist.filter(func(id) { id != productId });
      userProfiles.add(
        caller,
        {
          currentProfile with
          wishlist = updatedWishlist.toArray();
        },
      );
    } else {
      currentWishlist.add(productId);
      userProfiles.add(
        caller,
        {
          currentProfile with
          wishlist = currentWishlist.toArray();
        },
      );
    };
  };

  public query ({ caller }) func getWishlist() : async ?[ProductId] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access wishlist");
    };
    switch (userProfiles.get(caller)) {
      case (?profile) { ?profile.wishlist };
      case (null) { null };
    };
  };

  // Review Functions
  public shared ({ caller }) func addReview(productId : ProductId, review : Review) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add reviews");
    };

    let updatedReview = {
      principal = caller;
      rating = review.rating;
      reviewText = review.reviewText;
      timestamp = review.timestamp;
    };

    switch (products.get(productId)) {
      case (null) { Runtime.trap("Product does not exist") };
      case (?product) {
        let reviewsArray = List.fromArray<Review>(product.reviews);
        reviewsArray.add(updatedReview);
        let newProduct = {
          product with
          reviews = reviewsArray.toArray();
        };
        products.add(productId, newProduct);
      };
    };
  };
};
