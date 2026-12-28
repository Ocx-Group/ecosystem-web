import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { UserAffiliate } from '@app/core/models/user-affiliate-model/user.affiliate.model';
import { AffiliateService } from '@app/core/service/affiliate-service/affiliate.service';
import { testImports, testProviders } from '@app/testing/testing';

import { MyProfileEditPersonalInfoModalComponent } from './my-profile-edit-personal-info-modal.component';

describe('MyProfileEditPersonalInfoModalComponent', () => {
  let component: MyProfileEditPersonalInfoModalComponent;
  let update: jasmine.Spy;
  let error: jasmine.Spy;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [...testImports],
      providers: [...testProviders],
      declarations: [MyProfileEditPersonalInfoModalComponent],
    });
    const fixture = TestBed.createComponent(MyProfileEditPersonalInfoModalComponent);
    component = fixture.componentInstance;
    component.personalInfo = {
      id: 9, name: 'Maria', last_name: 'Lopez', email: 'maria@example.com', phone: '555', address: 'Calle 1',
    };
    fixture.detectChanges();
    component.onSetValuesPersonalInfo(component.personalInfo);
    update = spyOn(TestBed.inject(AffiliateService), 'updateAffiliate')
      .and.returnValue(of({ id: 9 } as UserAffiliate));
    error = spyOn(component, 'showError');
  });

  it('saves the profile without asking for the password when the email is the same', () => {
    component.editPersonalInfoForm.patchValue({ phone: '777' });

    component.onSaveEditInfoValues();

    expect(update).toHaveBeenCalledOnceWith({
      id: 9, name: 'Maria', last_name: 'Lopez', email: 'maria@example.com', phone: '777', address: 'Calle 1',
    });
  });

  it('asks for the current password when the email changes', () => {
    component.editPersonalInfoForm.patchValue({ email: 'nueva@example.com' });

    component.onSaveEditInfoValues();

    expect(component.isEmailChanged).toBeTrue();
    expect(update).not.toHaveBeenCalled();

    component.editPersonalInfoForm.patchValue({ current_password: 'Maria#2026' });
    component.onSaveEditInfoValues();

    expect(update).toHaveBeenCalledOnceWith(jasmine.objectContaining({
      email: 'nueva@example.com', current_password: 'Maria#2026',
    }));
    expect(component.personalInfo.email).toBe('nueva@example.com');
    expect(component.personalInfo.current_password).toBeUndefined();
  });

  it('says so when the change is refused', () => {
    update.and.returnValue(of(null));
    component.editPersonalInfoForm.patchValue({ email: 'nueva@example.com', current_password: 'mala' });

    component.onSaveEditInfoValues();

    expect(error).toHaveBeenCalledTimes(1);
    expect(component.personalInfo.email).toBe('maria@example.com');
  });
});
