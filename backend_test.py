import requests
import sys
import json
from datetime import datetime

class SkateAPITester:
    def __init__(self, base_url="https://trick-master-skate.preview.emergentagent.com"):
        self.base_url = base_url
        self.token = None
        self.user_id = None
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def log_test(self, name, success, details=""):
        """Log test results"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
            print(f"✅ {name} - PASSED")
        else:
            print(f"❌ {name} - FAILED: {details}")
        
        self.test_results.append({
            "test": name,
            "success": success,
            "details": details
        })

    def run_test(self, name, method, endpoint, expected_status, data=None):
        """Run a single API test"""
        url = f"{self.base_url}/api/{endpoint}"
        headers = {'Content-Type': 'application/json'}
        if self.token:
            headers['Authorization'] = f'Bearer {self.token}'

        print(f"\n🔍 Testing {name}...")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=headers, timeout=10)

            success = response.status_code == expected_status
            details = f"Status: {response.status_code}, Expected: {expected_status}"
            
            if not success:
                try:
                    error_data = response.json()
                    details += f", Response: {error_data}"
                except:
                    details += f", Response: {response.text}"
            
            self.log_test(name, success, details if not success else "")
            return success, response.json() if success and response.content else {}

        except Exception as e:
            self.log_test(name, False, f"Exception: {str(e)}")
            return False, {}

    def test_auth_register(self):
        """Test user registration"""
        timestamp = datetime.now().strftime('%H%M%S')
        test_user = {
            "email": f"test_user_{timestamp}@example.com",
            "password": "TestPass123!",
            "name": f"Test User {timestamp}"
        }
        
        success, response = self.run_test(
            "User Registration",
            "POST",
            "auth/register",
            200,
            data=test_user
        )
        
        if success and 'access_token' in response and 'user' in response:
            self.token = response['access_token']
            self.user_id = response['user']['id']
            self.test_user = test_user
            print(f"   Token received and stored")
            return True
        return False

    def test_auth_login(self):
        """Test user login with registered credentials"""
        if not hasattr(self, 'test_user'):
            self.log_test("User Login", False, "No test user available from registration")
            return False
            
        success, response = self.run_test(
            "User Login",
            "POST",
            "auth/login",
            200,
            data={"email": self.test_user["email"], "password": self.test_user["password"]}
        )
        
        if success and 'access_token' in response:
            self.token = response['access_token']  # Update token
            print(f"   Login successful, token refreshed")
            return True
        return False

    def test_get_tricks(self):
        """Test getting list of tricks"""
        success, response = self.run_test(
            "Get All Tricks",
            "GET",
            "tricks",
            200
        )
        
        if success and isinstance(response, list):
            print(f"   Found {len(response)} tricks")
            if len(response) > 0:
                # Store first trick ID for detailed testing
                self.sample_trick_id = response[0].get('id')
                print(f"   Sample trick ID: {self.sample_trick_id}")
            return True
        return False

    def test_filter_tricks_by_style(self):
        """Test filtering tricks by style"""
        success, response = self.run_test(
            "Filter Tricks by Style (Street)",
            "GET",
            "tricks?style=Street",
            200
        )
        
        if success and isinstance(response, list):
            print(f"   Found {len(response)} Street tricks")
            return True
        return False

    def test_filter_tricks_by_difficulty(self):
        """Test filtering tricks by difficulty"""
        success, response = self.run_test(
            "Filter Tricks by Difficulty (Principiante)",
            "GET",
            "tricks?difficulty=Principiante",
            200
        )
        
        if success and isinstance(response, list):
            print(f"   Found {len(response)} Principiante tricks")
            return True
        return False

    def test_get_trick_detail(self):
        """Test getting trick detail"""
        if not hasattr(self, 'sample_trick_id'):
            self.log_test("Get Trick Detail", False, "No sample trick ID available")
            return False
            
        success, response = self.run_test(
            "Get Trick Detail",
            "GET",
            f"tricks/{self.sample_trick_id}",
            200
        )
        
        if success and 'id' in response and 'name' in response:
            print(f"   Trick: {response['name']}")
            return True
        return False

    def test_user_progress(self):
        """Test user progress endpoints (requires auth)"""
        if not self.token:
            self.log_test("Get User Progress", False, "No auth token available")
            return False
            
        success, response = self.run_test(
            "Get User Progress",
            "GET",
            "user/progress",
            200
        )
        
        if success and isinstance(response, list):
            print(f"   Found {len(response)} progress entries")
            return True
        return False

    def test_update_progress(self):
        """Test updating user progress"""
        if not self.token or not hasattr(self, 'sample_trick_id'):
            self.log_test("Update User Progress", False, "Missing auth token or trick ID")
            return False
            
        success, response = self.run_test(
            "Update Progress to In Progress",
            "POST",
            "user/progress",
            200,
            data={"trick_id": self.sample_trick_id, "status": "in_progress"}
        )
        
        if success and 'status' in response:
            print(f"   Progress updated to: {response['status']}")
            
            # Test updating to completed
            success2, response2 = self.run_test(
                "Update Progress to Completed",
                "POST",
                "user/progress",
                200,
                data={"trick_id": self.sample_trick_id, "status": "completed"}
            )
            return success and success2
        return False

    def test_user_stats(self):
        """Test user statistics"""
        if not self.token:
            self.log_test("Get User Stats", False, "No auth token available")
            return False
            
        success, response = self.run_test(
            "Get User Statistics",
            "GET",
            "user/stats",
            200
        )
        
        if success and 'total_tricks' in response and 'completed' in response:
            stats = response
            print(f"   Total tricks: {stats['total_tricks']}")
            print(f"   Completed: {stats['completed']}")
            print(f"   In progress: {stats['in_progress']}")
            print(f"   Not started: {stats['not_started']}")
            return True
        return False

    def test_invalid_endpoints(self):
        """Test error handling for invalid endpoints"""
        # Test non-existent trick
        success, response = self.run_test(
            "Get Non-existent Trick",
            "GET",
            "tricks/invalid-id",
            404
        )
        
        # Test unauthorized access
        old_token = self.token
        self.token = "invalid-token"
        success2, response2 = self.run_test(
            "Unauthorized Access",
            "GET",
            "user/progress",
            401
        )
        self.token = old_token  # Restore token
        
        return success and success2

    def run_all_tests(self):
        """Run all API tests"""
        print("=" * 60)
        print("🛹 STARTING SKATE APP API TESTS")
        print("=" * 60)
        
        test_sequence = [
            self.test_auth_register,
            self.test_auth_login,
            self.test_get_tricks,
            self.test_filter_tricks_by_style,
            self.test_filter_tricks_by_difficulty,
            self.test_get_trick_detail,
            self.test_user_progress,
            self.test_update_progress,
            self.test_user_stats,
            self.test_invalid_endpoints
        ]
        
        for test in test_sequence:
            try:
                test()
            except Exception as e:
                print(f"❌ {test.__name__} - EXCEPTION: {str(e)}")
                self.tests_run += 1
        
        self.print_summary()
        return self.tests_passed == self.tests_run

    def print_summary(self):
        """Print test summary"""
        print("\n" + "=" * 60)
        print("📊 TEST SUMMARY")
        print("=" * 60)
        print(f"Tests Run: {self.tests_run}")
        print(f"Tests Passed: {self.tests_passed}")
        print(f"Tests Failed: {self.tests_run - self.tests_passed}")
        print(f"Success Rate: {(self.tests_passed/self.tests_run)*100:.1f}%")
        
        if self.tests_passed != self.tests_run:
            print("\n❌ FAILED TESTS:")
            for result in self.test_results:
                if not result['success']:
                    print(f"  - {result['test']}: {result['details']}")
        
        print("=" * 60)

def main():
    """Main test execution"""
    tester = SkateAPITester()
    success = tester.run_all_tests()
    return 0 if success else 1

if __name__ == "__main__":
    sys.exit(main())